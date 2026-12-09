import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/format";

export const metadata: Metadata = { title: "تواصلي معنا" };

export default function ContactPage() {
  const items = [
    { I: PhoneIcon, t: "اتصلي بنا", v: <span dir="ltr">{site.phone}</span> },
    { I: MailIcon, t: "البريد الإلكتروني", v: site.email },
    { I: PinIcon, t: "العنوان", v: site.address },
    { I: ClockIcon, t: "مواعيد العمل", v: site.hours },
  ];
  return (
    <>
      <section className="bg-gradient-to-bl from-blush via-cream to-beige py-20 text-center">
        <p className="eyebrow">Contact Us</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">تواصلي معنا</h1>
        <p className="mx-auto mt-4 max-w-xl px-4 text-muted">عندك سؤال عن منتج أو طلب؟ فريقنا موجود يساعدك في أي وقت.</p>
      </section>
      <section className="container-lux grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <a href={whatsappLink("أهلاً لؤلؤة، عندي استفسار")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[2rem] bg-[#25D366] p-6 text-white shadow-lg transition hover:brightness-105">
            <WhatsappIcon className="h-10 w-10" />
            <span><b className="block text-lg">الأسرع: كلمينا على واتساب</b><span className="text-sm text-white/90">بنرد عادةً خلال دقائق</span></span>
          </a>
          {items.map(({ I, t, v }) => (
            <div key={t} className="flex items-center gap-4 rounded-[2rem] border border-sand/70 bg-white/50 p-6">
              <span className="rounded-full bg-gold-soft p-3 text-gold"><I className="h-6 w-6" /></span>
              <span><b className="block">{t}</b><span className="text-muted">{v}</span></span>
            </div>
          ))}
        </div>
        <div className="rounded-[2rem] bg-cream p-6 sm:p-10">
          <h2 className="text-2xl font-bold">ابعتي لنا رسالة</h2>
          <p className="mt-2 text-muted">هنرد عليكي خلال 24 ساعة.</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
