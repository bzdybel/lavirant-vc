// Kontrakt HTTP współdzielony przez klienta i serwer — jedno źródło prawdy dla typów i walidacji.
// Kwoty zawsze w jednostkach podstawowych waluty (grosze).
import { z } from "zod";

export const MAX_ORDER_QUANTITY = 10;

export const checkoutRequestSchema = z.object({
  productSlug: z.string().min(1),
  quantity: z.number().int().min(1).max(MAX_ORDER_QUANTITY),
});
export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;

export interface ProductDto {
  slug: string;
  name: string;
  image: string;
  price: number;
  currency: string;
}

export interface OrderSummaryDto {
  product: ProductDto;
  quantity: number;
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
}

export interface CheckoutSessionDto {
  orderId: number;
  clientSecret: string;
  publishableKey: string;
  summary: OrderSummaryDto;
}

export type OrderStatus = "pending" | "paid" | "failed";

/** Stan zamówienia po płatności. Status zmienia tylko webhook Stripe. */
export interface CheckoutStatusDto {
  orderId: number;
  status: OrderStatus;
}

export interface ApiErrorDto {
  message: string;
}
