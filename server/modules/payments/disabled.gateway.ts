import { ServiceUnavailableError } from "../../http/errors";
import type { PaymentGateway } from "./payment.gateway";

/** Null Object dla środowiska bez kluczy Stripe (dev) — zamiast sprawdzeń `if (!stripe)` w kodzie. */
export class DisabledPaymentGateway implements PaymentGateway {
  readonly publishableKey = "";

  createPaymentIntent(): never {
    throw new ServiceUnavailableError("Payments are not configured");
  }

  parseWebhookEvent(): never {
    throw new ServiceUnavailableError("Payments are not configured");
  }
}
