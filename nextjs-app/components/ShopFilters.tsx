"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { CloseIcon, FilterIcon, SearchIcon } from "./icons";
import { formatPrice } from "@/lib/format";

interface Props {
  categories: { slug: string; name: string; count: number }[];
  bounds: { min: number; max: number };
  current: { q: string; category: string; minPrice?: number; maxPrice?: number; onSale: boolean; sort: string };
  total: number;
}

const PRICE_PRESETS = [
  { label: "أقل من 500 ج.م", min: undefined, max: 500 },
  { label: "500 - 1,000 ج.م", min: 500, max: 1000 },
  { label: "أكثر من 1,000 ج.م", min: 1000, max: undefined },
];

export default function ShopFilters({ categories, bounds, current, total }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState(current.q);
  const [min, setMin] = useState(current.minPrice?.toString() ?? "");
  const [max, setMax] = useState(current.maxPrice?.toString() ?? "");

  useEffect(() => {
    setQ(current.q);
    setMin(current.minPrice?.toString() ?? "");
    setMax(current.maxPrice?.toString() ?? "");
  }, [current.q, current.minPrice, current.maxPrice]);

  const apply = (patch: Partial<Record<"q" | "category" | "minPrice" | "maxPrice" | "onSale" | "sort", string | undefined>>) => {
    const next: Record<string, string | undefined> = {
      q: current.q || undefined,
      category: current.category || undefined,
      minPrice: current.minPrice?.toString(),
      maxPrice: current.maxPrice?.toString(),
      onSale: current.onSale ? "1" : undefined,
      sort: current.sort !== "featured" ? current.sort : undefined,
      ...patch,
    };
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v) sp.set(k, v);
    startTransition(() => router.push(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };

  const hasFilters = current.q || current.category || current.minPrice != null || current.maxPrice != null || current.onSale;

  const panel = (
    <div className="space-y-8">
      <form onSubmit={(e) => { e.preventDefault(); apply({ q: q.trim() || undefined }); }} role="search" className="relative">
        <label htmlFor="shop-q" className="label">بحث</label>
        <input id="shop-q" value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="اسم المنتج أو الخامة" className="field pl-11" />
        <button className="absolute bottom-2 left-2 rounded-full p-1.5 text-muted hover:text-gold" aria-label="بحث"><SearchIcon className="h-5 w-5" /></button>
      </form>

      <fieldset>
        <legend className="label mb-3">النوع</legend>
        <div className="space-y-1">
          {[{ slug: "", name: "الكل", count: categories.reduce((s, c) => s + c.count, 0) }, ...categories].map((c) => (
            <label key={c.slug || "all"} className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 transition hover:bg-beige ${current.category === c.slug ? "bg-gold-soft/70 font-bold text-ink" : ""}`}>
              <span className="flex items-center gap-2">
                <input type="radio" name="category" className="accent-[#A8823A]" checked={current.category === c.slug} onChange={() => apply({ category: c.slug || undefined })} />
                {c.name}
              </span>
              <span className="text-xs text-muted">{c.count}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label mb-3">السعر</legend>
        <div className="mb-3 flex flex-wrap gap-2">
          {PRICE_PRESETS.map((p) => {
            const active = current.minPrice === p.min && current.maxPrice === p.max;
            return (
              <button key={p.label} type="button" onClick={() => apply({ minPrice: p.min?.toString(), maxPrice: p.max?.toString() })}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${active ? "border-gold bg-gold text-white" : "border-sand hover:border-gold"}`}>{p.label}</button>
            );
          })}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); apply({ minPrice: min || undefined, maxPrice: max || undefined }); }} className="flex items-end gap-2">
          <div className="flex-1"><label htmlFor="min" className="text-xs text-muted">من</label><input id="min" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} placeholder={String(bounds.min)} className="field !px-3 !py-2" /></div>
          <div className="flex-1"><label htmlFor="max" className="text-xs text-muted">إلى</label><input id="max" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} placeholder={String(bounds.max)} className="field !px-3 !py-2" /></div>
          <button className="btn-dark !px-4 !py-2.5">تطبيق</button>
        </form>
        <p className="mt-2 text-xs text-muted">الأسعار من {formatPrice(bounds.min)} إلى {formatPrice(bounds.max)}</p>
      </fieldset>

      <label className="flex cursor-pointer items-center gap-2">
        <input type="checkbox" className="h-4 w-4 accent-[#A8823A]" checked={current.onSale} onChange={(e) => apply({ onSale: e.target.checked ? "1" : undefined })} />
        العروض والخصومات فقط
      </label>

      {hasFilters ? <button type="button" onClick={() => router.push(pathname)} className="text-sm text-rose-deep underline underline-offset-4">مسح كل الفلاتر</button> : null}
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-between gap-3 lg:col-span-2">
        <p className="text-sm text-muted" aria-live="polite">{pending ? "جارٍ التحميل..." : `${total} منتج`}</p>
        <div className="flex items-center gap-2">
          <button className="btn-outline !px-4 !py-2 lg:hidden" onClick={() => setMobileOpen(true)}><FilterIcon className="h-4 w-4" />الفلاتر</button>
          <label htmlFor="sort" className="sr-only">ترتيب حسب</label>
          <select id="sort" value={current.sort} onChange={(e) => apply({ sort: e.target.value === "featured" ? undefined : e.target.value })} className="field !w-auto !rounded-full !py-2 text-sm">
            <option value="featured">الأكثر تميزًا</option>
            <option value="newest">الأحدث</option>
            <option value="price-asc">السعر: من الأقل للأعلى</option>
            <option value="price-desc">السعر: من الأعلى للأقل</option>
          </select>
        </div>
      </div>

      <aside className={`hidden lg:block ${pending ? "opacity-60" : ""}`} aria-label="فلاتر المنتجات">{panel}</aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="الفلاتر">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[2rem] bg-ivory p-6 animate-fade-up">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">تصفية النتائج</h2>
              <button onClick={() => setMobileOpen(false)} aria-label="إغلاق" className="rounded-full p-2 hover:bg-beige"><CloseIcon className="h-6 w-6" /></button>
            </div>
            {panel}
            <button onClick={() => setMobileOpen(false)} className="btn-gold mt-8 w-full">عرض {total} منتج</button>
          </div>
        </div>
      ) : null}
    </>
  );
}
