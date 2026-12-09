import { describe, expect, it } from "vitest";
import { computeTotals } from "@/server/pricing";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/catalog-data";
import { discountPercent } from "@/lib/format";

describe("computeTotals", () => {
  it("adds shipping below the free-shipping threshold", () => {
    expect(computeTotals([{ unitPrice: 400, quantity: 2 }])).toEqual({ subtotal: 800, shipping: SHIPPING_FEE, total: 800 + SHIPPING_FEE });
  });
  it("ships free at or above the threshold", () => {
    expect(computeTotals([{ unitPrice: FREE_SHIPPING_THRESHOLD, quantity: 1 }]).shipping).toBe(0);
  });
  it("charges nothing for an empty cart", () => {
    expect(computeTotals([])).toEqual({ subtotal: 0, shipping: 0, total: 0 });
  });
});

describe("discountPercent", () => {
  it("rounds the discount", () => expect(discountPercent(1200, 1500)).toBe(20));
  it("returns null without a higher compare price", () => {
    expect(discountPercent(500, null)).toBeNull();
    expect(discountPercent(500, 400)).toBeNull();
  });
});
