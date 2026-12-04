// Port płatności — serwisy zależą od tego interfejsu, nie od SDK Stripe (DIP).

export interface CreatePaymentInput {
  amount: number;
  currency: string;
  metadata: Record<string, string>;
}

export interface PaymentIntent {
  id: string;
  clientSecret: string;
}

export type PaymentEvent =
  | { type: "payment_succeeded"; paymentIntentId: string }
  | { type: "payment_failed"; paymentIntentId: string }
  | { type: "ignored" };

export interface PaymentGateway {
  readonly publishableKey: string;
  createPaymentIntent(input: CreatePaymentInput): Promise<PaymentIntent>;
  /** Weryfikuje podpis webhooka i tłumaczy zdarzenie na zdarzenie domenowe. */
  parseWebhookEvent(rawBody: Buffer, signature: string | undefined): PaymentEvent;
}
