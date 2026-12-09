import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import NewsletterForm from "@/components/NewsletterForm";
import { GiftIcon, ReturnIcon, ShieldIcon, TruckIcon } from "@/components/icons";
import { categories } from "@/lib/catalog-data";
import { countByCategory, getFeatured, getNewArrivals, getOnSale } from "@/server/products";
import { discountPercent, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

const perks = [
  { I: TruckIcon, t: "توصيل لكل المحافظات", d: "خلال 2 إلى 5 أيام عمل" },
  { I: ShieldIcon, t: "خامات مضمونة", d: "مقاومة للاسوداد والحساسية" },
  { I: GiftIcon, t: "تغليف هدايا فاخر", d: "مجانًا مع كل طلب" },
  { I: ReturnIcon, t: "استبدال سهل", d: "خلال 14 يومًا من الاستلام" },
];

const testimonials = [
  { n: "نورهان", c: "القاهرة", t: "الخاتم أحلى من الصور بكتير، والتغليف كان شيك جدًا لدرجة إني اديته هدية على طول." },
  { n: "سلمى", c: "الإسكندرية", t: "السلسلة لابساها كل يوم من شهرين ولسه زي ما هي، والتوصيل كان سريع." },
  { n: "مريم", c: "المنصورة", t: "خدمة العملاء على الواتساب ساعدوني أختار الحلق المناسب لفستان الخطوبة. شكرًا!" },
];

export default function HomePage() {
  const newArrivals = getNewArrivals(8);
  const offers = getOnSale(4);
  const featured = getFeatured(4);
  const counts = countByCategory();
  const hero = featured[0];
  const topOffer = offers[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-blush via-cream to-beige">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-gold-soft/60 blur-3xl" />
        <div className="container-lux relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up text-center lg:text-right">
            <p className="eyebrow">New Collection 2026</p>
            <h1 className="mt-5 text-4xl leading-[1.3] font-bold sm:text-5xl lg:text-6xl">
              تفاصيل صغيرة<br />
              <span className="bg-gradient-to-l from-gold to-gold-light bg-clip-text text-transparent">بتحكي أناقتك</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-muted lg:mx-0">
              مجموعة جديدة من الخواتم والسلاسل والحلقان، مصممة بعناية بخامات تدوم ولمسات من اللؤلؤ والأحجار اللامعة.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/shop?sort=newest" className="btn-gold">تسوقي الجديد</Link>
              <Link href="/shop?onSale=1" className="btn-outline">اكتشفي العروض</Link>
            </div>
            <dl className="mt-12 flex justify-center gap-10 lg:justify-start">
              {[["+10K", "عميلة سعيدة"], ["27", "محافظة نوصل لها"], ["4.9★", "تقييم العملاء"]].map(([v, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd className="font-latin text-3xl font-semibold text-gold">{v}</dd><dd className="text-sm text-muted">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-[45%_45%_2rem_2rem] border-8 border-ivory shadow-2xl">
              <ProductArt art={hero?.art ?? "necklace"} gem={hero?.gem} metal="gold" variant={3} className="h-full w-full" title={hero?.name} />
            </div>
            <div className="absolute -bottom-6 -right-2 w-40 overflow-hidden rounded-3xl border-4 border-ivory shadow-xl sm:w-48">
              <ProductArt art="ring" gem="#F2B8C6" metal="rose" variant={1} className="aspect-square w-full" />
            </div>
            {hero ? (
              <Link href={`/product/${hero.slug}`} className="absolute top-8 -left-2 rounded-2xl bg-ivory/95 px-5 py-3 shadow-xl backdrop-blur transition hover:-translate-y-0.5">
                <span className="block text-xs text-muted">الأكثر طلبًا</span>
                <span className="block font-display font-bold">{hero.name}</span>
                <span className="text-sm font-bold text-gold">{formatPrice(hero.price)}</span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="border-y border-sand/60 bg-ivory">
        <div className="container-lux grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {perks.map(({ I, t, d }) => (
            <div key={t} className="flex items-center gap-3">
              <span className="rounded-full bg-gold-soft p-3 text-gold"><I className="h-6 w-6" /></span>
              <div><p className="text-sm font-bold">{t}</p><p className="text-xs text-muted">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-lux py-20">
        <SectionTitle eyebrow="Collections" title="تسوقي حسب القسم" subtitle="من الخاتم الرقيق للسلسلة اللافتة، كل قطعة مختارة لتكمل إطلالتك." />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className="group text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl bg-beige">
                <ProductArt art={c.art} gem={["#F4EDE4", "#F2B8C6", "#2E8B6E", "#F2B8C6", "#F4EDE4"][i]} metal={i % 3 === 1 ? "rose" : "gold"} variant={i % 4} className="h-full w-full transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/30 to-transparent" />
              </div>
              <h3 className="mt-4 text-xl font-bold transition group-hover:text-gold">{c.name}</h3>
              <p className="text-sm text-muted">{counts[c.slug] ?? 0} قطعة</p>
            </Link>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="bg-cream py-20">
        <div className="container-lux">
          <SectionTitle eyebrow="New Arrivals" title="وصل حديثًا" subtitle="أحدث القطع اللي انضمت لمجموعتنا، اختاريها قبل ما تخلص." />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}
          </div>
          <div className="mt-12 text-center"><Link href="/shop?sort=newest" className="btn-outline">عرض كل المنتجات</Link></div>
        </div>
      </section>

      {/* Offer banner */}
      {topOffer ? (
        <section className="container-lux py-20">
          <div className="relative grid overflow-hidden rounded-[2.5rem] bg-ink text-ivory lg:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-center p-10 sm:p-14">
              <p className="eyebrow !text-gold-light">Limited Offer</p>
              <h2 className="mt-4 text-3xl leading-snug font-bold sm:text-4xl">خصومات تصل إلى {discountPercent(topOffer.price, topOffer.compareAtPrice)}%<br />على قطع مختارة</h2>
              <p className="mt-4 max-w-md text-ivory/70">عروض لفترة محدودة على أجمل القطع، الكميات محدودة فاستغلي الفرصة.</p>
              <div className="mt-8"><Link href="/shop?onSale=1" className="btn-gold">تسوقي العروض</Link></div>
            </div>
            <div className="relative min-h-72">
              <ProductArt art={topOffer.art} gem={topOffer.gem} metal={topOffer.colors[0].metal} variant={2} className="absolute inset-0 h-full w-full" title={topOffer.name} />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink/60 lg:to-ink" />
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {offers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}

      {/* Story */}
      <section className="bg-blush/60 py-20">
        <div className="container-lux grid items-center gap-12 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <ProductArt art="earrings" gem="#F4EDE4" metal="gold" variant={3} className="aspect-[3/4] w-full rounded-[2rem]" />
            <ProductArt art="bracelet" gem="#F2B8C6" metal="rose" variant={0} className="mt-12 aspect-[3/4] w-full rounded-[2rem]" />
          </div>
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">صُنعت لتكون جزءًا من حكايتك</h2>
            <p className="mt-6 leading-8 text-muted">في لؤلؤة بنؤمن إن الإكسسوار مش مجرد زينة، هو تفصيلة بتعبّر عن شخصيتك. بنختار خاماتنا بعناية، ونصمم كل قطعة عشان تعيش معاكي سنين وتفضل لامعة زي أول يوم.</p>
            <Link href="/about" className="btn-dark mt-8">اعرفي أكثر عنا</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-lux py-20">
        <SectionTitle eyebrow="Reviews" title="آراء عميلاتنا" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.n} className="rounded-[2rem] border border-sand/70 bg-white/60 p-8">
              <div className="text-gold" aria-label="5 نجوم">★★★★★</div>
              <blockquote className="mt-4 leading-8">“{t.t}”</blockquote>
              <figcaption className="mt-5 text-sm"><b>{t.n}</b> <span className="text-muted">· {t.c}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-lux">
        <div className="rounded-[2.5rem] bg-gradient-to-l from-gold-soft via-cream to-blush px-6 py-14 text-center">
          <h2 className="text-3xl font-bold">انضمي لعائلة لؤلؤة</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">كوني أول من يعرف بالتشكيلات الجديدة والعروض الحصرية.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
