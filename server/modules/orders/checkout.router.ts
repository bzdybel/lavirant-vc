import { Router } from "express";
import { checkoutRequestSchema } from "@shared/api";
import { NotFoundError } from "../../http/errors";
import { asyncHandler, validateBody } from "../../http/middleware";
import type { CheckoutService } from "./checkout.service";

const PAYMENT_INTENT_ID = /^pi_[A-Za-z0-9_]{1,255}$/;

export function checkoutRouter(checkout: CheckoutService) {
  const router = Router();

  router.post(
    "/",
    validateBody(checkoutRequestSchema),
    asyncHandler(async (req, res) => {
      res.status(201).json(await checkout.startCheckout(req.body));
    }),
  );

  router.get(
    "/status/:paymentIntentId",
    asyncHandler(async (req, res) => {
      const { paymentIntentId } = req.params;
      if (!PAYMENT_INTENT_ID.test(paymentIntentId)) throw new NotFoundError("Order not found");
      res.json(await checkout.getStatus(paymentIntentId));
    }),
  );

  return router;
}
