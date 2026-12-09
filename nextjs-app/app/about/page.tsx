import type { Metadata } from "next";
import Link from "next/link";
import ProductArt from "@/components/ProductArt";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "من نحن" };

const values = [
  { t: "جودة بلا مساومة", d: "نختار خامات مقاومة للاسوداد والحساسية، ونفحص كل قطعة يدويًا قبل شحنها." },
  { t: "تصميم بروح عصرية", d: "تصاميمنا بتجمع بين الكلاسيكية والصيحات الحديثة عشان تناسب كل يوم وكل مناسبة." },
  { t: "تجربة تليق بكِ", d: "من التغليف الفاخر لخدمة العملاء على واتساب، كل تفصيلة معمولة عشان تبسطك." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-bl from-blush via-cream to-beige py-20 text-center">
        <p className="eyebrow">About Loulwa</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">حكاية لؤلؤة</h1>
        <p className="mx-auto mt-6 max-w-2xl px-4 text-lg leading-8 text-muted">بدأنا بحلم بسيط: إن كل ست تلاقي إكسسوار راقي يعبّر عنها، بجودة عالية وسعر مناسب، من غير ما تضطر تدور كتير.</p>
      </section>

      <section className="container-lux grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="relative">
          <ProductArt art="necklace" gem="#F4EDE4" metal="gold" variant={3} className="aspect-[4/5] w-full rounded-t-full rounded-b-[2rem]" />
          <div className="absolute -bottom-6 -left-4 rounded-3xl bg-ink px-7 py-5 text-ivory shadow-xl"><span className="font-latin block text-4xl text-gold-light">2019</span><span className="text-sm">بداية الحكاية</span></div>
        </div>
        <div className="space-y-6 leading-8 text-muted">
          <h2 className="text-3xl font-bold text-ink">من شغف صغير لبراند بتحبه آلاف الستات</h2>
          <p>بدأت لؤلؤة سنة 2019 من ورشة صغيرة في القاهرة، بمجموعة محدودة من الخواتم والسلاسل المصنوعة بإيد مصرية. ومع حب عميلاتنا وثقتهم، كبرنا لنقدم النهارده تشكيلة كاملة من الخواتم والأساور والسلاسل والحلقان وإكسسوارات الشعر.</p>
          <p>بنشتغل مع أفضل الموردين، وبنستخدم الفضة الإسترليني والستانلس ستيل المطلي بطبقات ذهب سميكة عشان القطعة تفضل معاكي سنين. وكل قطعة بتوصلك في علبة هدية فاخرة، لأنك تستاهلي.</p>
          <Link href="/shop" className="btn-gold">تسوقي المجموعة</Link>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container-lux">
          <SectionTitle eyebrow="Our Values" title="قيمنا" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.t} className="rounded-[2rem] bg-ivory p-8 text-center">
                <span className="font-latin text-5xl text-gold-light">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{v.t}</h3>
                <p className="mt-3 leading-7 text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="policies" className="container-lux scroll-mt-28 py-20">
        <SectionTitle eyebrow="Policies" title="الشحن والاستبدال" />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-sand/70 p-8">
            <h3 className="text-xl font-bold">الشحن والتوصيل</h3>
            <ul className="mt-4 space-y-2 leading-7 text-muted">
              <li>✦ التوصيل لكل محافظات مصر خلال 2 إلى 5 أيام عمل.</li>
              <li>✦ مصاريف الشحن 60 ج.م، ومجاني للطلبات فوق 1,500 ج.م.</li>
              <li>✦ الدفع عند الاستلام أو عن طريق إنستاباي والمحافظ الإلكترونية.</li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-sand/70 p-8">
            <h3 className="text-xl font-bold">الاستبدال والاسترجاع</h3>
            <ul className="mt-4 space-y-2 leading-7 text-muted">
              <li>✦ استبدال أو استرجاع خلال 14 يومًا من الاستلام.</li>
              <li>✦ يشترط أن تكون القطعة بحالتها الأصلية وفي علبتها.</li>
              <li>✦ الحلقان غير قابلة للاسترجاع لأسباب صحية.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
