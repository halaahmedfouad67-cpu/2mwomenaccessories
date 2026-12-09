import Link from "next/link";
import Logo from "./Logo";
import { categories } from "@/lib/catalog-data";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TiktokIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ivory/80">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-7">{site.description}</p>
          <div className="flex gap-3">
            {[{ I: InstagramIcon, l: "إنستجرام", h: site.social.instagram }, { I: FacebookIcon, l: "فيسبوك", h: site.social.facebook }, { I: TiktokIcon, l: "تيك توك", h: site.social.tiktok }].map(({ I, l, h }) => (
              <a key={l} href={h} aria-label={l} className="rounded-full border border-ivory/20 p-2.5 transition hover:border-gold-light hover:text-gold-light"><I className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold text-gold-light">الأقسام</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (<li key={c.slug}><Link className="transition hover:text-gold-light" href={`/shop?category=${c.slug}`}>{c.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold text-gold-light">روابط مهمة</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="transition hover:text-gold-light" href="/about">من نحن</Link></li>
            <li><Link className="transition hover:text-gold-light" href="/contact">تواصلي معنا</Link></li>
            <li><Link className="transition hover:text-gold-light" href="/shop?onSale=1">العروض</Link></li>
            <li><Link className="transition hover:text-gold-light" href="/about#policies">الشحن والاسترجاع</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold text-gold-light">تواصلي معنا</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><PhoneIcon className="h-5 w-5 text-gold-light" /><span dir="ltr">{site.phone}</span></li>
            <li className="flex items-center gap-2"><MailIcon className="h-5 w-5 text-gold-light" />{site.email}</li>
            <li className="flex items-center gap-2"><PinIcon className="h-5 w-5 text-gold-light" />{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-6 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} {site.name} · جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
