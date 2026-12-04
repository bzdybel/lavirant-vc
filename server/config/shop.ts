// Konfiguracja sklepu — jedyne miejsce, w którym ustala się ceny.
// Kwoty w groszach. Serwer nigdy nie przyjmuje kwot od klienta.

export const CURRENCY = "pln";

export const SHIPPING_FEE = 1299;

export interface Product {
  slug: string;
  name: string;
  image: string;
  price: number;
}

export const PRODUCTS: readonly Product[] = [
  {
    slug: "lavirant",
    name: "Lavirant — gra towarzyska",
    image: "/images/box-400x400.webp",
    price: 19999,
  },
];
