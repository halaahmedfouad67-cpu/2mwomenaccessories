"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import ProductArt from "./ProductArt";
import QuantityInput from "./QuantityInput";
import { CloseIcon, TrashIcon } from "./icons";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/catalog-data";

export default function CartDrawer() {
  const { isOpen, close, lines, subtotal, setQuantity, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  if (!isOpen) return null;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="سلة المشتريات">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={close} />
      <aside className="animate-drawer absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <h2 className="text-xl font-bold">سلة المشتريات</h2>
          <button onClick={close} aria-label="إغلاق السلة" className="rounded-full p-2 hover:bg-beige"><CloseIcon className="h-6 w-6" /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ProductArt art="ring" className="h-36 w-36 rounded-full" />
            <p className="text-lg font-bold">سلتك فاضية لسه</p>
            <p className="text-sm text-muted">اكتشفي أحدث تشكيلاتنا واختاري اللي يعبّر عنك.</p>
            <Link href="/shop" onClick={close} className="btn-gold mt-2">تسوقي الآن</Link>
          </div>
        ) : (
          <>
            <div className="border-b border-sand/70 bg-cream px-6 py-4 text-sm">
              {remaining > 0 ? (
                <p>أضيفي منتجات بقيمة <b className="text-gold">{formatPrice(remaining)}</b> واحصلي على شحن مجاني</p>
              ) : (
                <p className="font-bold text-gold">مبروك! طلبك مؤهل للشحن المجاني ✦</p>
              )}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                <div className="h-full rounded-full bg-gradient-to-l from-gold to-gold-light transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-sand/70 overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={`${l.productId}-${l.color}`} className="flex gap-4 py-5">
                  <Link href={`/product/${l.slug}`} onClick={close} className="shrink-0">
                    <ProductArt art={l.art} gem={l.gem} metal={l.metal} className="h-24 w-24 rounded-xl" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold">{l.name}</p>
                        <p className="text-sm text-muted">اللون: {l.color}</p>
                      </div>
                      <button onClick={() => remove(l.productId, l.color)} className="rounded-full p-1.5 text-muted hover:bg-blush hover:text-rose-deep" aria-label={`حذف ${l.name}`}>
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityInput value={l.quantity} onChange={(v) => setQuantity(l.productId, l.color, v)} small />
                      <span className="font-bold text-gold">{formatPrice(l.price * l.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-sand bg-cream px-6 py-5">
              <div className="flex justify-between text-lg"><span>الإجمالي الفرعي</span><b>{formatPrice(subtotal)}</b></div>
              <p className="text-xs text-muted">مصاريف الشحن تُحسب في صفحة إتمام الطلب.</p>
              <Link href="/checkout" onClick={close} className="btn-gold w-full">إتمام الطلب</Link>
              <Link href="/cart" onClick={close} className="btn-outline w-full">عرض السلة</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
