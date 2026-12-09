"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import ProductArt from "./ProductArt";
import QuantityInput from "./QuantityInput";
import { TrashIcon } from "./icons";
import { formatPrice } from "@/lib/format";

export default function CartView() {
  const { lines, ready, subtotal, shipping, total, setQuantity, remove } = useCart();
  if (!ready) return <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-[2rem] bg-beige" />;
  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-md text-center">
        <ProductArt art="necklace" className="mx-auto h-48 w-48 rounded-full" />
        <p className="mt-6 text-xl font-bold">سلتك فاضية</p>
        <p className="mt-2 text-muted">ابدئي التسوق واختاري القطع اللي تعجبك.</p>
        <Link href="/shop" className="btn-gold mt-6">تسوقي الآن</Link>
      </div>
    );
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-sand rounded-[2rem] border border-sand/70 bg-white/50 px-6">
        {lines.map((l) => (
          <li key={`${l.productId}-${l.color}`} className="flex flex-wrap items-center gap-5 py-6">
            <Link href={`/product/${l.slug}`}><ProductArt art={l.art} gem={l.gem} metal={l.metal} className="h-28 w-28 rounded-2xl" /></Link>
            <div className="min-w-40 flex-1">
              <Link href={`/product/${l.slug}`} className="font-display text-lg font-bold hover:text-gold">{l.name}</Link>
              <p className="text-sm text-muted">اللون: {l.color}</p>
              <p className="mt-1 text-sm text-gold">{formatPrice(l.price)}</p>
            </div>
            <QuantityInput value={l.quantity} onChange={(v) => setQuantity(l.productId, l.color, v)} />
            <span className="w-28 text-left font-bold">{formatPrice(l.price * l.quantity)}</span>
            <button onClick={() => remove(l.productId, l.color)} className="rounded-full p-2 text-muted hover:bg-blush hover:text-rose-deep" aria-label={`حذف ${l.name}`}><TrashIcon className="h-5 w-5" /></button>
          </li>
        ))}
      </ul>
      <aside className="h-fit space-y-4 rounded-[2rem] bg-cream p-8 lg:sticky lg:top-28">
        <h2 className="text-xl font-bold">ملخص الطلب</h2>
        <div className="flex justify-between"><span>الإجمالي الفرعي</span><span>{formatPrice(subtotal)}</span></div>
        <div className="flex justify-between"><span>الشحن</span><span>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</span></div>
        <div className="flex justify-between border-t border-sand pt-4 text-lg font-bold"><span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span></div>
        <Link href="/checkout" className="btn-gold w-full">إتمام الطلب</Link>
        <Link href="/shop" className="block text-center text-sm text-muted underline underline-offset-4">متابعة التسوق</Link>
      </aside>
    </div>
  );
}
