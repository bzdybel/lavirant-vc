import Stripe from "stripe";
import { BadRequestError, ServiceUnavailableError } from "../../http/errors";
import type { CreatePaymentInput, PaymentEvent, PaymentGateway } from "./payment.gateway";

export interface StripeGatewayConfig {
  secretKey: string;
  publishableKey: string;
  webhookSecret?: string;
}

export class StripePaymentGateway implements PaymentGateway {
  readonly publishableKey: string;
  private readonly stripe: Stripe;
  private readonly webhookSecret?: string;

  constructor(config: StripeGatewayConfig) {
    this.stripe = new Stripe(config.secretKey);
    this.publishableKey = config.publishableKey;
    this.webhookSecret = config.webhookSecret;
  }

  async createPaymentIntent({ amount, currency, metadata }: CreatePaymentInput) {
    const intent = await this.stripe.paymentIntents.create({
      amount,
      currency,
      metadata,
      automatic_payment_methods: { enabled: true },
    });
    if (!intent.client_secret) throw new Error(`PaymentIntent ${intent.id} has no client_secret`);
    return { id: intent.id, clientSecret: intent.client_secret };
  }

  parseWebhookEvent(rawBody: Buffer, signature: string | undefined): PaymentEvent {
    if (!this.webhookSecret) throw new ServiceUnavailableError("Stripe webhook is not configured");
    if (!signature) throw new BadRequestError("Missing Stripe signature");

    let event: Stripe.Event;
    try {
      event = this.stripe.webhooks.constructEvent(rawBody, signature, this.webhookSecret);
    } catch {
      throw new BadRequestError("Invalid Stripe signature");
    }

    switch (event.type) {
      case "payment_intent.succeeded":
        return { type: "payment_succeeded", paymentIntentId: event.data.object.id };
      case "payment_intent.payment_failed":
        return { type: "payment_failed", paymentIntentId: event.data.object.id };
      default:
        return { type: "ignored" };
    }
  }
}
