export interface PriceBreakdown {
  unitPrice: number;
  quantity: number;
  subtotal: number;
  shipping: number;
  total: number;
}

/** Czysta funkcja — cała logika cenowa w jednym, łatwo testowalnym miejscu. */
export function calculatePrice(
  unitPrice: number,
  quantity: number,
  shippingFee: number,
): PriceBreakdown {
  const subtotal = unitPrice * quantity;
  return { unitPrice, quantity, subtotal, shipping: shippingFee, total: subtotal + shippingFee };
}
