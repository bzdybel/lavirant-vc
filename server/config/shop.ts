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
    image:
      "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
    price: 19999,
  },
];
