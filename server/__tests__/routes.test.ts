import express, { type Express } from "express";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

// Testy charakteryzujące: utrwalają obecne zachowanie API przed refaktorem.
// `it.fails` oznacza znany błąd — gdy zostanie naprawiony (etap 2), test zacznie
// „nieoczekiwanie przechodzić” i trzeba będzie zdjąć z niego oznaczenie.

let app: Express;

beforeAll(async () => {
  // Stripe jest konfigurowany przy imporcie modułu — wymuszamy tryb bez klucza.
  delete process.env.STRIPE_SECRET_KEY;
  const { registerRoutes } = await import("../routes");
  app = express();
  app.use(express.json());
  await registerRoutes(app);
});

describe("GET /api/products", () => {
  it.fails("zwraca listę produktów (BUG: storage nie implementuje getAllProducts)", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe("POST /api/create-payment-intent", () => {
  it("zwraca 500, gdy Stripe nie jest skonfigurowany", async () => {
    const res = await request(app).post("/api/create-payment-intent").send({ amount: 10 });
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: "Stripe is not configured" });
  });
});

describe("POST /api/orders", () => {
  it.each([
    [{}],
    [{ productId: 1 }],
    [{ productId: 1, quantity: 0 }],
    [{ productId: 1, quantity: -2 }],
  ])("odrzuca niepoprawne dane %j kodem 400", async (body) => {
    const res = await request(app).post("/api/orders").send(body);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: "Invalid order data" });
  });

  it.fails(
    "tworzy zamówienie dla poprawnych danych (BUG: brak getProduct/createOrder)",
    async () => {
      const res = await request(app).post("/api/orders").send({ productId: 1, quantity: 1 });
      expect(res.status).toBe(201);
    },
  );
});
