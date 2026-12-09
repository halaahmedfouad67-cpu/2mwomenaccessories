import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ShopFilters from "@/components/ShopFilters";
import { categories } from "@/lib/catalog-data";
import { productFiltersSchema } from "@/lib/validators";
import { countByCategory, getPriceBounds, listProducts } from "@/server/products";

export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const cat = categories.find((c) => c.slug === sp.category);
  return { title: cat ? cat.name : sp.q ? `نتائج البحث: ${sp.q}` : "المتجر" };
}

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  const raw = await searchParams;
  const flat = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));
  const filters = productFiltersSchema.parse(flat);
  const result = listProducts({ ...filters, pageSize: 12 });
  const bounds = getPriceBounds();
  const counts = countByCategory();
  const cat = categories.find((c) => c.slug === filters.category);

  const pageHref = (page: number) => {
    const sp = new URLSearchParams(flat as Record<string, string>);
    sp.set("page", String(page));
    return `/shop?${sp.toString()}`;
  };

  return (
    <>
      <section className="bg-gradient-to-bl from-blush via-cream to-beige py-14 text-center">
        <nav aria-label="مسار التصفح" className="text-sm text-muted"><Link href="/" className="hover:text-gold">الرئيسية</Link> / <span>المتجر</span></nav>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{filters.onSale ? "العروض" : cat ? cat.name : "كل المنتجات"}</h1>
        <p className="mt-3 text-muted">{cat ? cat.tagline : "اكتشفي تشكيلتنا الكاملة من الإكسسوارات الراقية"}</p>
      </section>

      <div className="container-lux grid gap-10 py-12 lg:grid-cols-[17rem_1fr]">
        <ShopFilters
          categories={categories.map((c) => ({ slug: c.slug, name: c.name, count: counts[c.slug] ?? 0 }))}
          bounds={bounds}
          current={{ q: filters.q ?? "", category: filters.category ?? "", minPrice: filters.minPrice, maxPrice: filters.maxPrice, onSale: !!filters.onSale, sort: filters.sort ?? "featured" }}
          total={result.total}
        />

        <div>
          {result.items.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-sand py-20 text-center">
              <p className="text-2xl font-bold">لم نجد منتجات مطابقة</p>
              <p className="mt-2 text-muted">جربي تغيير الفلاتر أو البحث بكلمة أخرى.</p>
              <Link href="/shop" className="btn-outline mt-6">عرض كل المنتجات</Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
                {result.items.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 3} />)}
              </div>
              {result.pages > 1 ? (
                <nav className="mt-14 flex justify-center gap-2" aria-label="الصفحات">
                  {Array.from({ length: result.pages }, (_, i) => i + 1).map((n) => (
                    <Link key={n} href={pageHref(n)} aria-current={n === result.page ? "page" : undefined}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${n === result.page ? "border-gold bg-gold text-white" : "border-sand hover:border-gold"}`}>{n}</Link>
                  ))}
                </nav>
              ) : null}
            </>
          )}
        </div>
      </div>
    </>
  );
}
