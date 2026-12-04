/** Formatuje kwotę w jednostkach podstawowych (grosze) jako cenę w lokalizacji pl-PL. */
export function formatPrice(amountInMinorUnits: number, currency: string): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amountInMinorUnits / 100);
}
