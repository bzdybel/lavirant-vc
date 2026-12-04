import { Router } from "express";
import { checkoutRequestSchema } from "@shared/api";
import { asyncHandler, validateBody } from "../../http/middleware";
import type { CheckoutService } from "./checkout.service";

export function checkoutRouter(checkout: CheckoutService) {
  const router = Router();

  router.post(
    "/",
    validateBody(checkoutRequestSchema),
    asyncHandler(async (req, res) => {
      res.status(201).json(await checkout.startCheckout(req.body));
    }),
  );

  return router;
}
