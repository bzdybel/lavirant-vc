import express, { type Express } from "express";
import { errorHandler, requestLogger } from "./http/middleware";
import { rateLimitPerIp, securityHeaders } from "./http/security";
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

export interface AppOptions {
  /** Content-Security-Policy; wyłączone w dev (Vite wstrzykuje skrypty inline). */
  csp?: boolean;
  /** Liczba reverse proxy przed aplikacją — potrzebna, by limity liczyły prawdziwe IP klientów. */
  trustProxy?: number;
  /** Limity na IP w oknie 15 minut. */
  limits?: { startCheckout: number; checkoutStatus: number };
}

const LIMIT_WINDOW_MS = 15 * 60 * 1000;
// Jedna wizyta na /checkout to 1 start i do 15 zapytań o status.
const DEFAULT_LIMITS = { startCheckout: 20, checkoutStatus: 150 };

/**
 * Buduje aplikację HTTP z wstrzykniętych zależności (bez nasłuchu) — testowalna przez supertest.
 * `mountFrontend` (Vite w dev, pliki statyczne w prod) jest montowany po API, a przed error handlerem.
 */
export async function createApp(
  { products, payments, checkout, currency }: AppDeps,
  mountFrontend?: (app: Express) => void | Promise<void>,
  { csp = true, trustProxy = 0, limits = DEFAULT_LIMITS }: AppOptions = {},
) {
  const app = express();
  app.set("trust proxy", trustProxy);
  app.disable("x-powered-by");

  app.use(securityHeaders({ csp }));
  app.use(requestLogger);
  // Każdy start płatności tworzy PaymentIntent w Stripe i zamówienie w bazie.
  app.post(
    "/api/checkout",
    rateLimitPerIp({ windowMs: LIMIT_WINDOW_MS, limit: limits.startCheckout }),
  );
  app.get(
    "/api/checkout/status/*",
    rateLimitPerIp({ windowMs: LIMIT_WINDOW_MS, limit: limits.checkoutStatus }),
  );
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
