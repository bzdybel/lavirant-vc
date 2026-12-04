// Composition root: jedyne miejsce, które zna konkretne implementacje i składa zależności.
import { createServer } from "http";
import { createApp } from "./app";
import { loadEnv } from "./config/env";
import { CURRENCY, PRODUCTS, SHIPPING_FEE } from "./config/shop";
import { connectDatabase } from "./db/client";
import { log } from "./log";
import { CheckoutService } from "./modules/orders/checkout.service";
import { DrizzleOrderRepository } from "./modules/orders/order.repository";
import { DisabledPaymentGateway } from "./modules/payments/disabled.gateway";
import type { PaymentGateway } from "./modules/payments/payment.gateway";
import { StripePaymentGateway } from "./modules/payments/stripe.gateway";
import { StaticProductRepository } from "./modules/products/product.repository";
import { serveStatic } from "./static";

async function main() {
  const env = loadEnv();
  const { db } = await connectDatabase(env.DATABASE_URL);

  const payments: PaymentGateway =
    env.STRIPE_SECRET_KEY && env.STRIPE_PUBLISHABLE_KEY
      ? new StripePaymentGateway({
          secretKey: env.STRIPE_SECRET_KEY,
          publishableKey: env.STRIPE_PUBLISHABLE_KEY,
          webhookSecret: env.STRIPE_WEBHOOK_SECRET,
        })
      : new DisabledPaymentGateway();
  if (payments instanceof DisabledPaymentGateway) {
    log("Stripe keys missing — payments are disabled", "config");
  }

  const products = new StaticProductRepository(PRODUCTS);
  const orders = new DrizzleOrderRepository(db);
  const checkout = new CheckoutService(products, orders, payments, {
    currency: CURRENCY,
    shippingFee: SHIPPING_FEE,
  });

  const server = createServer();
  const isDev = env.NODE_ENV === "development";
  const app = await createApp(
    { products, payments, checkout, currency: CURRENCY },
    async (app) => {
      if (isDev) {
        const { setupVite } = await import("./vite");
        await setupVite(app, server);
      } else {
        serveStatic(app);
      }
    },
    { csp: !isDev, trustProxy: env.TRUST_PROXY },
  );
  server.on("request", app);

  server.listen({ port: env.PORT, host: "0.0.0.0" }, () => {
    log(`serving on port ${env.PORT}`);
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
