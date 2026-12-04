import Stripe from "stripe";
import { describe, expect, it } from "vitest";
import { StripePaymentGateway } from "./stripe.gateway";

const webhookSecret = "whsec_test";
const gateway = new StripePaymentGateway({
  secretKey: "sk_test_dummy",
  publishableKey: "pk_test_dummy",
  webhookSecret,
});

function signedEvent(type: string, objectId = "pi_123") {
  const payload = JSON.stringify({
    id: "evt_1",
    object: "event",
    type,
    data: { object: { id: objectId } },
  });
  const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret: webhookSecret });
  return { body: Buffer.from(payload), signature };
}

describe("StripePaymentGateway.parseWebhookEvent", () => {
  it.each([
    ["payment_intent.succeeded", { type: "payment_succeeded", paymentIntentId: "pi_123" }],
    ["payment_intent.payment_failed", { type: "payment_failed", paymentIntentId: "pi_123" }],
    ["charge.refunded", { type: "ignored" }],
  ])("mapuje %s na zdarzenie domenowe", (type, expected) => {
    const { body, signature } = signedEvent(type);
    expect(gateway.parseWebhookEvent(body, signature)).toEqual(expected);
  });

  it("odrzuca podpis wygenerowany innym sekretem", () => {
    const { body } = signedEvent("payment_intent.succeeded");
    const forged = Stripe.webhooks.generateTestHeaderString({
      payload: body.toString(),
      secret: "inny",
    });
    expect(() => gateway.parseWebhookEvent(body, forged)).toThrow("Invalid Stripe signature");
  });

  it("odrzuca żądanie bez podpisu", () => {
    const { body } = signedEvent("payment_intent.succeeded");
    expect(() => gateway.parseWebhookEvent(body, undefined)).toThrow("Missing Stripe signature");
  });
});
