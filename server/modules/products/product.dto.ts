import type { ProductDto } from "@shared/api";
import type { Product } from "../../config/shop";

export function toProductDto(product: Product, currency: string): ProductDto {
  return { ...product, currency };
}
