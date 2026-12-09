import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductPurchase from "@/components/ProductPurchase";
import SectionTitle from "@/components/SectionTitle";
import { GiftIcon, ReturnIcon, ShieldIcon, TruckIcon } from "@/components/icons";
import { categories } from "@/lib/catalog-data";
import { getProductBySlug, getRelatedProducts } from "@/server/products";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return { title: "المنتج غير موجود" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  const cat = categories.find((c) => c.slug === product.category);

  return (
    <>
      <div className="container-lux py-6">
        <nav aria-label="مسار التصفح" className="text-sm text-muted">
          <Link href="/" className="hover:text-gold">الرئيسية</Link> / <Link href="/shop" className="hover:text-gold">المتجر</Link>
          {cat ? <> / <Link href={`/shop?category=${cat.slug}`} className="hover:text-gold">{cat.name}</Link></> : null} / <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <section className="container-lux">
        <ProductPurchase product={product} categoryName={cat?.name ?? ""} />
      </section>

      <section className="container-lux mt-16 grid gap-8 lg:grid-cols-3">
        <div className="rounded-[2rem] bg-cream p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold">تفاصيل المنتج</h2>
          <p className="mt-4 leading-8 text-muted">{product.description}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            <li className="flex gap-2"><span className="text-gold">✦</span><span><b>الخامة:</b> {product.material}</span></li>
            {product.details.map((d) => (<li key={d} className="flex gap-2"><span className="text-gold">✦</span>{d}</li>))}
          </ul>
          <h3 className="mt-8 text-lg font-bold">نصائح للعناية</h3>
          <p className="mt-2 leading-8 text-muted">احفظي القطعة في علبتها بعيدًا عن الرطوبة، وتجنبي ملامستها للعطور والكريمات، وامسحيها بقطعة قماش ناعمة بعد كل استخدام لتحافظ على بريقها.</p>
        </div>
        <ul className="space-y-4 rounded-[2rem] border border-sand/70 p-8">
          {[{ I: TruckIcon, t: "توصيل خلال 2-5 أيام", d: "شحن مجاني فوق 1,500 ج.م" }, { I: ReturnIcon, t: "استبدال خلال 14 يومًا", d: "طالما القطعة بحالتها الأصلية" }, { I: GiftIcon, t: "تغليف هدية مجاني", d: "علبة فاخرة مع كارت إهداء" }, { I: ShieldIcon, t: "ضمان الجودة", d: "ضمان 6 أشهر ضد الاسوداد" }].map(({ I, t, d }) => (
            <li key={t} className="flex items-center gap-3"><span className="rounded-full bg-gold-soft p-2.5 text-gold"><I className="h-5 w-5" /></span><span><b className="block text-sm">{t}</b><span className="text-xs text-muted">{d}</span></span></li>
          ))}
        </ul>
      </section>

      {related.length ? (
        <section className="container-lux mt-24">
          <SectionTitle eyebrow="You may also like" title="قد يعجبك أيضًا" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}
    </>
  );
}
