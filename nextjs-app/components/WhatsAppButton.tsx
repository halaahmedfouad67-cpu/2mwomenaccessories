import { WhatsappIcon } from "./icons";
import { whatsappLink } from "@/lib/format";

export default function WhatsAppButton() {
  return (
    <a href={whatsappLink("أهلاً لؤلؤة، عندي استفسار عن منتجاتكم")} target="_blank" rel="noopener noreferrer"
      className="group fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105 sm:bottom-8 sm:left-8"
      aria-label="تواصلي معنا عبر واتساب">
      <WhatsappIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-40 sm:inline">كلمينا على واتساب</span>
    </a>
  );
}
