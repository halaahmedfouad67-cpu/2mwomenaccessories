import Link from "next/link";
import { site } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex flex-col items-center leading-none" aria-label={`${site.name} - الصفحة الرئيسية`}>
      <span dir="ltr" className={`font-display text-4xl leading-none font-bold sm:text-5xl ${light ? "text-ivory" : "text-ink"}`}>
        {site.name}
        <span className="text-gold">.</span>
      </span>
      <span className="font-latin mt-1 text-[10px] tracking-[0.3em] text-gold">{site.latinName}</span>
    </Link>
  );
}
