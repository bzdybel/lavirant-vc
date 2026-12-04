import type { Express } from "express";
import request from "supertest";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Database } from "../db/client";
import type { OrderRepository } from "../modules/orders/order.repository";
import { DisabledPaymentGateway } from "../modules/payments/disabled.gateway";
import {
  createTestApp,
  createTestDatabase,
  FakePaymentGateway,
  resetDatabase,
  TEST_SIGNATURE,
} from "./helpers";

let db: Database;
let app: Express;
let orders: OrderRepository;
let payments: FakePaymentGateway;

beforeAll(async () => {
  db = await createTestDatabase();
});

beforeEach(async () => {
  await resetDatabase(db);
  payments = new FakePaymentGateway();
  ({ app, orders } = await createTestApp(db, payments));
});

const sendWebhook = (event: object, signature = TEST_SIGNATURE) =>
  request(app)
    .post("/api/stripe/webhook")
    .set("content-type", "application/json")
    .set("stripe-signature", signature)
    .send(JSON.stringify(event));

describe("GET /api/products", () => {
  it("zwraca katalog z walutą", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      expect.objectContaining({ slug: "lavirant", price: 10000, currency: "pln" }),
    ]);
  });

  it("zwraca produkt po slugu albo 404", async () => {
    expect((await request(app).get("/api/products/lavirant")).status).toBe(200);
    const missing = await request(app).get("/api/products/nie-ma");
    expect(missing.status).toBe(404);
    expect(missing.body).toEqual({ message: "Product not found" });
  });
});

describe("POST /api/checkout", () => {
  it("liczy kwotę po stronie serwera i tworzy zamówienie pending", async () => {
    const res = await request(app)
      .post("/api/checkout")
      // `amount` od klienta musi zostać zignorowany.
      .send({ productSlug: "lavirant", quantity: 2, amount: 1 });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      clientSecret: "pi_fake_1_secret",
      publishableKey: "pk_test_fake",
      summary: { quantity: 2, subtotal: 20000, shipping: 1500, total: 21500, currency: "pln" },
    });
    expect(payments.created).toEqual([
      { amount: 21500, currency: "pln", metadata: { productSlug: "lavirant", quantity: "2" } },
    ]);
    expect(await orders.findById(res.body.orderId)).toMatchObject({
      status: "pending",
      total: 21500,
      paymentIntentId: "pi_fake_1",
    });
  });

  it.each([
    [{}],
    [{ productSlug: "lavirant" }],
    [{ productSlug: "lavirant", quantity: 0 }],
    [{ productSlug: "lavirant", quantity: 1.5 }],
    [{ productSlug: "lavirant", quantity: 11 }],
    [{ productSlug: "", quantity: 1 }],
  ])("odrzuca niepoprawne dane %j kodem 400", async (body) => {
    const res = await request(app).post("/api/checkout").send(body);
    expect(res.status).toBe(400);
    expect(payments.created).toHaveLength(0);
  });

  it("zwraca 400 dla niepoprawnego JSON", async () => {
    const res = await request(app)
      .post("/api/checkout")
      .set("content-type", "application/json")
      .send("{nie-json");
    expect(res.status).toBe(400);
  });

  it("zwraca 404 dla nieznanego produktu", async () => {
    const res = await request(app).post("/api/checkout").send({ productSlug: "x", quantity: 1 });
    expect(res.status).toBe(404);
  });

  it("zwraca 503, gdy płatności nie są skonfigurowane", async () => {
    const { app } = await createTestApp(db, new DisabledPaymentGateway());
    const res = await request(app)
      .post("/api/checkout")
      .send({ productSlug: "lavirant", quantity: 1 });
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ message: "Payments are not configured" });
  });
});

describe("POST /api/stripe/webhook", () => {
  async function startCheckout() {
    const res = await request(app)
      .post("/api/checkout")
      .send({ productSlug: "lavirant", quantity: 1 });
    return res.body.orderId as number;
  }

  it("oznacza zamówienie jako opłacone po payment_succeeded", async () => {
    const orderId = await startCheckout();
    const res = await sendWebhook({ type: "payment_succeeded", paymentIntentId: "pi_fake_1" });

    expect(res.status).toBe(200);
    expect((await orders.findById(orderId))?.status).toBe("paid");
  });

  it("oznacza zamówienie jako nieudane po payment_failed", async () => {
    const orderId = await startCheckout();
    await sendWebhook({ type: "payment_failed", paymentIntentId: "pi_fake_1" });
    expect((await orders.findById(orderId))?.status).toBe("failed");
  });

  it("nie cofa opłaconego zamówienia (zdarzenia poza kolejnością)", async () => {
    const orderId = await startCheckout();
    await sendWebhook({ type: "payment_succeeded", paymentIntentId: "pi_fake_1" });
    await sendWebhook({ type: "payment_failed", paymentIntentId: "pi_fake_1" });
    expect((await orders.findById(orderId))?.status).toBe("paid");
  });

  it("odrzuca zdarzenie z niepoprawnym podpisem", async () => {
    const orderId = await startCheckout();
    const res = await sendWebhook(
      { type: "payment_succeeded", paymentIntentId: "pi_fake_1" },
      "zly",
    );
    expect(res.status).toBe(400);
    expect((await orders.findById(orderId))?.status).toBe("pending");
  });
});

describe("GET /api/checkout/status/:paymentIntentId", () => {
  it("zwraca status zamówienia zmieniany przez webhook", async () => {
    const { body } = await request(app)
      .post("/api/checkout")
      .send({ productSlug: "lavirant", quantity: 1 });

    const before = await request(app).get("/api/checkout/status/pi_fake_1");
    expect(before.status).toBe(200);
    expect(before.body).toEqual({ orderId: body.orderId, status: "pending" });

    await sendWebhook({ type: "payment_succeeded", paymentIntentId: "pi_fake_1" });
    const after = await request(app).get("/api/checkout/status/pi_fake_1");
    expect(after.body).toEqual({ orderId: body.orderId, status: "paid" });
  });

  it.each(["pi_nieznany", "nie-pi", "pi_%27%20OR%201%3D1"])("zwraca 404 dla %s", async (id) => {
    const res = await request(app).get(`/api/checkout/status/${id}`);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Order not found" });
  });
});

it("zwraca JSON 404 dla nieznanej ścieżki API", async () => {
  const res = await request(app).get("/api/nie-ma");
  expect(res.status).toBe(404);
  expect(res.body).toEqual({ message: "Not found" });
});
