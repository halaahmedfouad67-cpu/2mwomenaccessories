"use client";

import { useCart } from "./CartProvider";
import { BagIcon } from "./icons";
import type { Product } from "@/lib/types";

export default function QuickAdd({ product }: { product: Product }) {
  const { add } = useCart();
  const color = product.colors[0];
  const soldOut = product.stock <= 0;
  return (
    <button type="button" disabled={soldOut}
      onClick={() => add({ productId: product.id, slug: product.slug, name: product.name, art: product.art, gem: product.gem, color: color.name, metal: color.metal, price: product.price, quantity: 1, image: product.images[0] })}
      className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory/95 py-2.5 text-sm font-bold text-ink shadow-lg backdrop-blur transition hover:bg-ink hover:text-ivory disabled:opacity-60"
      aria-label={`أضيفي ${product.name} إلى السلة`}>
      <BagIcon className="h-4 w-4" />
      {soldOut ? "نفدت الكمية" : "أضيفي للسلة"}
    </button>
  );
}
