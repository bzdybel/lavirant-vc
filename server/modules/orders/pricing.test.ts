import { describe, expect, it } from "vitest";
import { calculatePrice } from "./pricing";

describe("calculatePrice", () => {
  it("dolicza stałą opłatę za dostawę raz na zamówienie", () => {
    expect(calculatePrice(14999, 3, 1499)).toEqual({
      unitPrice: 14999,
      quantity: 3,
      subtotal: 44997,
      shipping: 1499,
      total: 46496,
    });
  });
});
