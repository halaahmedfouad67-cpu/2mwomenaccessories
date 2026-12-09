const egp = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatPrice(value: number): string {
  return `${egp.format(value)} ج.م`;
}

export function discountPercent(price: number, compareAt: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function whatsappLink(text: string, number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201000000000") {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
