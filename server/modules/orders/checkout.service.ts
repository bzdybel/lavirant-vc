import type { CheckoutRequest, CheckoutSessionDto, CheckoutStatusDto } from "@shared/api";
import { NotFoundError } from "../../http/errors";
import type { PaymentEvent, PaymentGateway } from "../payments/payment.gateway";
import type { ProductRepository } from "../products/product.repository";
import { toProductDto } from "../products/product.dto";
import type { OrderRepository } from "./order.repository";
import { calculatePrice } from "./pricing";

export interface CheckoutConfig {
  currency: string;
  shippingFee: number;
}

export class CheckoutService {
  constructor(
    private readonly products: ProductRepository,
    private readonly orders: OrderRepository,
    private readonly payments: PaymentGateway,
    private readonly config: CheckoutConfig,
  ) {}

  /** Wylicza kwotę po stronie serwera, tworzy płatność i zamówienie w statusie `pending`. */
  async startCheckout({ productSlug, quantity }: CheckoutRequest): Promise<CheckoutSessionDto> {
    const product = await this.products.findBySlug(productSlug);
    if (!product) throw new NotFoundError("Product not found");

    const { currency, shippingFee } = this.config;
    const price = calculatePrice(product.price, quantity, shippingFee);

    const intent = await this.payments.createPaymentIntent({
      amount: price.total,
      currency,
      metadata: { productSlug, quantity: String(quantity) },
    });

    const order = await this.orders.create({
      productSlug,
      quantity,
      unitPrice: price.unitPrice,
      shipping: price.shipping,
      total: price.total,
      currency,
      paymentIntentId: intent.id,
    });

    return {
      orderId: order.id,
      clientSecret: intent.clientSecret,
      publishableKey: this.payments.publishableKey,
      summary: {
        product: toProductDto(product, currency),
        quantity,
        subtotal: price.subtotal,
        shipping: price.shipping,
        total: price.total,
        currency,
      },
    };
  }

  /** Status zamówienia dla strony potwierdzenia; identyfikator płatności zna tylko kupujący. */
  async getStatus(paymentIntentId: string): Promise<CheckoutStatusDto> {
    const order = await this.orders.findByPaymentIntent(paymentIntentId);
    if (!order) throw new NotFoundError("Order not found");
    return { orderId: order.id, status: order.status };
  }

  /** Jedyne miejsce zmiany statusu zamówienia — wyłącznie na podstawie zweryfikowanego zdarzenia. */
  async handlePaymentEvent(event: PaymentEvent): Promise<void> {
    switch (event.type) {
      case "payment_succeeded":
        await this.orders.updateStatusByPaymentIntent(event.paymentIntentId, "paid");
        return;
      case "payment_failed":
        await this.orders.updateStatusByPaymentIntent(event.paymentIntentId, "failed");
        return;
      case "ignored":
        return;
    }
  }
}
