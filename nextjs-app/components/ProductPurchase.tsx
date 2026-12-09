"use client";

import { useState } from "react";
import ProductImage from "./ProductImage";
import QuantityInput from "./QuantityInput";
import { useCart } from "./CartProvider";
import { BagIcon, CheckIcon, WhatsappIcon } from "./icons";
import { discountPercent, formatPrice, whatsappLink } from "@/lib/format";
import type { Product } from "@/lib/types";

const SWATCH: Record<string, string> = {
  gold: "linear-gradient(135deg,#FBF0C8,#E2BC5C 45%,#A97C22)",
  silver: "linear-gradient(135deg,#FFFFFF,#D3D6DB 45%,#8F959E)",
  rose: "linear-gradient(135deg,#FCE3D8,#E2A48D 45%,#A9614D)",
};
const VIEWS = ["الصورة الرئيسية", "صورة مقربة", "زاوية جانبية", "على قماش الحرير"];

export default function ProductPurchase({ product, categoryName }: { product: Product; categoryName: string }) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;
  const maxQty = Math.min(10, Math.max(1, product.stock));

  const addToCart = () => {
    add({ productId: product.id, slug: product.slug, name: product.name, art: product.art, gem: product.gem, color: color.name, metal: color.metal, price: product.price, quantity: qty, image: product.images[0] });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row-reverse lg:sticky lg:top-28 lg:self-start">
        <div className="flex gap-3 sm:flex-col" role="tablist" aria-label="صور المنتج">
          {VIEWS.map((label, i) => (
            <button key={label} role="tab" aria-selected={view === i} aria-label={label} onClick={() => setView(i)}
              className={`overflow-hidden rounded-2xl border-2 transition ${view === i ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}>
              <ProductImage product={product} metal={color.metal} variant={i} className="h-20 w-20 sm:h-24 sm:w-24" sizes="96px" />
            </button>
          ))}
        </div>
        <div className="group relative flex-1 overflow-hidden rounded-[2rem] bg-beige">
          <ProductImage product={product} metal={color.metal} variant={view} priority className="aspect-square w-full transition duration-700 group-hover:scale-110" sizes="(min-width:1024px) 45vw, 100vw" />
          {off ? <span className="absolute top-5 right-5 rounded-full bg-rose-deep px-4 py-1.5 text-sm font-bold text-white">خصم {off}%</span> : null}
        </div>
      </div>

      {/* Info */}
      <div className="lg:py-4">
        <p className="eyebrow">{categoryName}</p>
        <h1 className="mt-3 text-3xl leading-snug font-bold sm:text-4xl">{product.name}</h1>
        <div className="mt-3 flex items-center gap-2 text-sm"><span className="text-gold">★★★★★</span><span className="text-muted">(تقييمات العميلات 4.9)</span></div>
        <p className="mt-6 flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold text-gold">{formatPrice(product.price)}</span>
          {off ? <s className="text-lg text-muted">{formatPrice(product.compareAtPrice!)}</s> : null}
        </p>
        <p className="mt-6 leading-8 text-muted">{product.description}</p>

        <div className="mt-8">
          <p className="label">اللون: <span className="font-normal text-muted">{color.name}</span></p>
          <div className="mt-3 flex gap-3" role="radiogroup" aria-label="اختاري اللون">
            {product.colors.map((c) => (
              <button key={c.name} role="radio" aria-checked={color.name === c.name} aria-label={c.name} onClick={() => setColor(c)}
                className={`flex items-center gap-2 rounded-full border-2 py-1.5 ps-1.5 pe-4 text-sm transition ${color.name === c.name ? "border-gold bg-gold-soft/40" : "border-sand hover:border-gold/60"}`}>
                <span className="h-7 w-7 rounded-full shadow-inner" style={{ background: SWATCH[c.metal] }} />{c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <QuantityInput value={qty} onChange={setQty} max={maxQty} />
          <button onClick={addToCart} disabled={soldOut} className="btn-gold flex-1 !py-3.5 text-base">
            {added ? <><CheckIcon className="h-5 w-5" />تمت الإضافة</> : soldOut ? "نفدت الكمية" : <><BagIcon className="h-5 w-5" />أضيفي إلى السلة</>}
          </button>
        </div>
        <a href={whatsappLink(`أهلاً لؤلؤة، حابة أطلب: ${product.name} - اللون: ${color.name} - الكمية: ${qty}`)} target="_blank" rel="noopener noreferrer"
          className="btn mt-3 w-full border border-[#25D366]/40 !py-3.5 text-[#128C4A] hover:bg-[#25D366]/10">
          <WhatsappIcon className="h-5 w-5" />اطلبي مباشرة عبر واتساب
        </a>

        <p className={`mt-5 text-sm ${product.stock <= 10 ? "text-rose-deep" : "text-muted"}`}>
          {soldOut ? "هذا المنتج غير متوفر حاليًا" : product.stock <= 10 ? `باقي ${product.stock} قطع فقط، اطلبيها الآن!` : "متوفر في المخزون ✓"}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-sand pt-6 text-sm">
          <div><dt className="text-muted">الخامة</dt><dd className="font-bold">{product.material}</dd></div>
          <div><dt className="text-muted">الدفع</dt><dd className="font-bold">عند الاستلام أو إنستاباي</dd></div>
        </dl>
      </div>
    </div>
  );
}
