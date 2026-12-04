import express, { Router } from "express";
import { asyncHandler } from "../../http/middleware";
import type { CheckoutService } from "../orders/checkout.service";
import type { PaymentGateway } from "./payment.gateway";

/** Webhook Stripe — wymaga surowego body do weryfikacji podpisu, więc montowany przed express.json(). */
export function stripeWebhookRouter(payments: PaymentGateway, checkout: CheckoutService) {
  const router = Router();

  router.post(
    "/",
    express.raw({ type: "application/json" }),
    asyncHandler(async (req, res) => {
      const event = payments.parseWebhookEvent(req.body, req.header("stripe-signature"));
      await checkout.handlePaymentEvent(event);
      res.json({ received: true });
    }),
  );

  return router;
}
