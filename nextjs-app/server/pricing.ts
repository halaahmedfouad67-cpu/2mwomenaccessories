import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/catalog-data";

export interface PricedLine {
  unitPrice: number;
  quantity: number;
}

export function computeTotals(lines: PricedLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}
