import type { RequestHandler } from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const STRIPE_JS = ["https://js.stripe.com", "https://*.js.stripe.com"];

/**
 * Nagłówki bezpieczeństwa (helmet). CSP dopuszcza tylko to, czego strona używa:
 * Stripe.js (skrypt, ramki, API), Google Fonts i style inline (framer-motion animuje
 * przez atrybut `style`). W dev CSP jest wyłączone, bo Vite wstrzykuje skrypty inline.
 */
export function securityHeaders({ csp }: { csp: boolean }): RequestHandler {
  return helmet({
    contentSecurityPolicy: csp
      ? {
          directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", ...STRIPE_JS],
            frameSrc: [...STRIPE_JS, "https://hooks.stripe.com"],
            connectSrc: ["'self'", "https://api.stripe.com"],
            imgSrc: ["'self'", "data:", "https://*.stripe.com"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
          },
        }
      : false,
  });
}

interface LimitOptions {
  /** Okno w milisekundach. */
  windowMs: number;
  limit: number;
}

/** Limit żądań na adres IP z odpowiedzią w formacie błędów API (`{ message }`). */
export function rateLimitPerIp({ windowMs, limit }: LimitOptions): RequestHandler {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({ message: "Too many requests, please try again later" });
    },
  });
}
