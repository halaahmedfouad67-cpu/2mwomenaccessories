import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, WhatsappIcon } from "@/components/icons";
import { getOrderByNumber } from "@/server/orders";
import { formatPrice, whatsappLink } from "@/lib/format";

export const metadata: Metadata = { title: "تم استلام طلبك", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function OrderPage({ params, searchParams }: { params: Promise<{ number: string }>; searchParams: Promise<{ t?: string }> }) {
  const { number } = await params;
  const { t } = await searchParams;
  const order = t ? getOrderByNumber(number, t) : null;
  if (!order) notFound();

  const waText = `أهلاً لؤلؤة، أنا ${order.customerName} وعملت طلب رقم ${order.number} بإجمالي ${formatPrice(order.total)}${order.paymentMethod === "instapay" ? "، وعايزة بيانات التحويل على إنستاباي" : ""}`;

  return (
    <div className="container-lux max-w-3xl py-16">
      <div className="text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-l from-gold to-gold-light text-white shadow-xl"><CheckIcon className="h-10 w-10" /></span>
        <h1 className="mt-6 text-4xl font-bold">شكرًا لكِ، تم استلام طلبك!</h1>
        <p className="mt-3 text-muted">رقم الطلب: <b className="font-latin text-lg tracking-wider text-ink" dir="ltr">{order.number}</b></p>
        <p className="mt-2 text-muted">هنتواصل معاكي على <span dir="ltr">{order.phone}</span> لتأكيد الطلب وموعد التوصيل.</p>
      </div>
      <div className="mt-10 rounded-[2rem] bg-cream p-8">
        <ul className="divide-y divide-sand">
          {order.items.map((i) => (
            <li key={`${i.name}-${i.color}`} className="flex justify-between py-3"><span>{i.name} <span className="text-sm text-muted">({i.color}) × {i.quantity}</span></span><b>{formatPrice(i.unitPrice * i.quantity)}</b></li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 border-t border-sand pt-4">
          <div className="flex justify-between"><span>الشحن</span><span>{order.shipping === 0 ? "مجاني" : formatPrice(order.shipping)}</span></div>
          <div className="flex justify-between text-lg font-bold"><span>الإجمالي</span><span className="text-gold">{formatPrice(order.total)}</span></div>
          <div className="flex justify-between text-sm text-muted"><span>الدفع</span><span>{order.paymentMethod === "cod" ? "عند الاستلام" : "إنستاباي / محفظة"}</span></div>
          <div className="flex justify-between text-sm text-muted"><span>العنوان</span><span>{order.city}، {order.address}</span></div>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-105"><WhatsappIcon className="h-5 w-5" />تابعي طلبك على واتساب</a>
        <Link href="/shop" className="btn-outline">متابعة التسوق</Link>
      </div>
    </div>
  );
}
