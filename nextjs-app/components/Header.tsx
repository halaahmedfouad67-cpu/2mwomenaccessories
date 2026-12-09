"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ProductArt from "./ProductArt";
import { useCart } from "./CartProvider";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { nav } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import type { ArtKind, Metal } from "@/lib/types";

interface Suggestion { slug: string; name: string; price: number; art: ArtKind; gem: string; metal: Metal }

export default function Header() {
  const { count, open, ready } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Suggestion[] | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) {
      setResults(null);
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (res.ok) setResults((await res.json()).items);
      } catch {
        /* aborted */
      }
    }, 220);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
    setSearchOpen(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]) && !href.includes("?"));

  return (
    <>
      <div className="bg-ink py-2 text-center text-xs text-gold-soft sm:text-sm">
        شحن مجاني للطلبات فوق 1,500 ج.م ✦ الدفع عند الاستلام في كل محافظات مصر
      </div>
      <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? "border-sand/70 bg-ivory/90 shadow-sm backdrop-blur-md" : "border-transparent bg-ivory"}`}>
        <div className="container-lux flex h-20 items-center justify-between gap-4">
          <button className="rounded-full p-2 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="فتح القائمة">
            <MenuIcon className="h-6 w-6" />
          </button>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="القائمة الرئيسية">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}
                className={`relative py-2 text-[15px] transition hover:text-gold ${isActive(item.href) ? "text-gold" : "text-ink"} after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-px after:bg-gold after:transition-all ${isActive(item.href) ? "after:w-full" : "after:w-0 hover:after:w-full"}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2"><Logo /></div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button className="rounded-full p-2.5 transition hover:bg-beige" onClick={() => setSearchOpen((v) => !v)} aria-label="بحث" aria-expanded={searchOpen}>
              <SearchIcon className="h-6 w-6" />
            </button>
            <button className="relative rounded-full p-2.5 transition hover:bg-beige" onClick={open} aria-label={`سلة المشتريات (${count})`}>
              <BagIcon className="h-6 w-6" />
              {ready && count > 0 ? (
                <span className="absolute -top-0.5 -left-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-deep px-1 text-[11px] font-bold text-white">{count}</span>
              ) : null}
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div className="border-t border-sand/60 bg-ivory animate-fade-up">
            <div className="container-lux py-4">
              <form onSubmit={submitSearch} role="search" className="relative">
                <SearchIcon className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-muted" />
                <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="ابحثي عن خاتم، سلسلة، لؤلؤ..." className="field pr-12" aria-label="ابحثي عن منتج" />
              </form>
              {results ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {results.length === 0 ? (
                    <p className="text-sm text-muted">لا توجد نتائج مطابقة، جربي كلمة أخرى.</p>
                  ) : (
                    results.map((r) => (
                      <Link key={r.slug} href={`/product/${r.slug}`} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-beige">
                        <ProductArt art={r.art} gem={r.gem} metal={r.metal} className="h-14 w-14 rounded-lg" />
                        <span className="flex-1">
                          <span className="block text-sm font-bold">{r.name}</span>
                          <span className="text-sm text-gold">{formatPrice(r.price)}</span>
                        </span>
                      </Link>
                    ))
                  )}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="القائمة">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-80 max-w-[85%] flex-col bg-ivory p-6 shadow-2xl animate-fade-up">
            <div className="mb-8 flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة" className="rounded-full p-2 hover:bg-beige"><CloseIcon className="h-6 w-6" /></button>
            </div>
            <nav className="flex flex-col gap-1" aria-label="قائمة الموبايل">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-lg transition hover:bg-beige">{item.label}</Link>
              ))}
            </nav>
            <div className="mt-auto rounded-2xl bg-blush p-5 text-sm text-ink">
              محتاجة مساعدة في الاختيار؟ كلمينا على واتساب وهنساعدك تختاري الأنسب ليكي.
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
