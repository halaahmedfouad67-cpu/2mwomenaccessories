import Link from "next/link";
import ProductImage from "./ProductImage";
import QuickAdd from "./QuickAdd";
import { discountPercent, formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

const DOT: Record<string, string> = { gold: "#D9B970", silver: "#C9CCD1", rose: "#E2A48D" };

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const off = discountPercent(product.price, product.compareAtPrice);
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-beige">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <ProductImage product={product} priority={priority} className="h-full w-full transition duration-700 group-hover:scale-105 group-hover:opacity-0" />
          <ProductImage product={product} variant={1} className="absolute inset-0 h-full w-full scale-105 opacity-0 transition duration-700 group-hover:scale-100 group-hover:opacity-100" />
        </Link>
        <div className="pointer-events-none absolute top-3 right-3 flex flex-col gap-1.5">
          {off ? <span className="rounded-full bg-rose-deep px-3 py-1 text-xs font-bold text-white">خصم {off}%</span> : null}
          {product.isNew ? <span className="rounded-full bg-ivory/90 px-3 py-1 text-xs font-bold text-gold">جديد</span> : null}
        </div>
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-100 transition duration-300 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <QuickAdd product={product} />
        </div>
      </div>
      <div className="mt-4 space-y-1.5 px-1 text-center">
        <h3 className="font-display text-lg leading-snug"><Link href={`/product/${product.slug}`} className="transition hover:text-gold">{product.name}</Link></h3>
        <p className="flex items-center justify-center gap-2">
          <span className="font-bold text-gold">{formatPrice(product.price)}</span>
          {off ? <s className="text-sm text-muted">{formatPrice(product.compareAtPrice!)}</s> : null}
        </p>
        <div className="flex justify-center gap-1.5" aria-label={`الألوان: ${product.colors.map((c) => c.name).join("، ")}`}>
          {product.colors.map((c) => (<span key={c.name} title={c.name} className="h-3 w-3 rounded-full ring-1 ring-sand ring-offset-1" style={{ background: DOT[c.metal] }} />))}
        </div>
      </div>
    </article>
  );
}
