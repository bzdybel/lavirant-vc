import express, { type Express } from "express";
import { errorHandler, requestLogger } from "./http/middleware";
import type { CheckoutService } from "./modules/orders/checkout.service";
import { checkoutRouter } from "./modules/orders/checkout.router";
import type { PaymentGateway } from "./modules/payments/payment.gateway";
import { stripeWebhookRouter } from "./modules/payments/webhook.router";
import type { ProductRepository } from "./modules/products/product.repository";
import { productsRouter } from "./modules/products/products.router";

export interface AppDeps {
  products: ProductRepository;
  payments: PaymentGateway;
  checkout: CheckoutService;
  currency: string;
}

/**
 * Buduje aplikację HTTP z wstrzykniętych zależności (bez nasłuchu) — testowalna przez supertest.
 * `mountFrontend` (Vite w dev, pliki statyczne w prod) jest montowany po API, a przed error handlerem.
 */
export async function createApp(
  { products, payments, checkout, currency }: AppDeps,
  mountFrontend?: (app: Express) => void | Promise<void>,
) {
  const app = express();

  app.use(requestLogger);
  app.use("/api/stripe/webhook", stripeWebhookRouter(payments, checkout));
  app.use(express.json());

  app.use("/api/products", productsRouter(products, currency));
  app.use("/api/checkout", checkoutRouter(checkout));
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "Not found" });
  });

  await mountFrontend?.(app);
  app.use(errorHandler);

  return app;
}
