"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";
import ProductArt from "./ProductArt";
import { governorates } from "@/lib/site";
import { formatPrice } from "@/lib/format";

type Errors = Record<string, string>;

export default function CheckoutForm() {
  const { lines, ready, subtotal, shipping, total, clear } = useCart();
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [payment, setPayment] = useState<"cod" | "instapay">("cod");

  if (!ready) return <div className="mx-auto h-96 max-w-5xl animate-pulse rounded-[2rem] bg-beige" />;
  if (lines.length === 0) {
    return (
      <div className="text-center">
        <p className="text-lg">سلتك فاضية، أضيفي منتجات الأول.</p>
        <Link href="/shop" className="btn-gold mt-6">تسوقي الآن</Link>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setFormError("");
    const fd = new FormData(e.currentTarget);
    const body = {
      customerName: String(fd.get("customerName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      city: String(fd.get("city") ?? ""),
      address: String(fd.get("address") ?? ""),
      notes: String(fd.get("notes") ?? ""),
      paymentMethod: payment,
      items: lines.map((l) => ({ productId: l.productId, color: l.color, quantity: l.quantity })),
    };
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.fieldErrors ?? {});
        setFormError(data.error ?? "تعذر إتمام الطلب");
        return;
      }
      clear();
      router.push(`/order/${data.number}?t=${data.token}`);
    } catch {
      setFormError("تعذر الاتصال، تأكدي من الإنترنت وحاولي مرة أخرى");
    } finally {
      setSubmitting(false);
    }
  };

  const err = (k: string) => (errors[k] ? <p className="mt-1 text-sm text-rose-deep" id={`${k}-err`}>{errors[k]}</p> : null);
  const aria = (k: string) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div className="space-y-8">
        <fieldset className="rounded-[2rem] border border-sand/70 bg-white/50 p-6 sm:p-8">
          <legend className="px-2 text-xl font-bold">بيانات التوصيل</legend>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><label htmlFor="customerName" className="label">الاسم بالكامل *</label><input id="customerName" name="customerName" autoComplete="name" required className="field" {...aria("customerName")} />{err("customerName")}</div>
            <div><label htmlFor="phone" className="label">رقم الموبايل *</label><input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="01xxxxxxxxx" required className="field text-right" {...aria("phone")} />{err("phone")}</div>
            <div><label htmlFor="email" className="label">البريد الإلكتروني (اختياري)</label><input id="email" name="email" type="email" dir="ltr" autoComplete="email" className="field text-right" {...aria("email")} />{err("email")}</div>
            <div className="sm:col-span-2"><label htmlFor="city" className="label">المحافظة *</label>
              <select id="city" name="city" required defaultValue="" className="field" {...aria("city")}>
                <option value="" disabled>اختاري المحافظة</option>
                {governorates.map((g) => <option key={g}>{g}</option>)}
              </select>{err("city")}
            </div>
            <div className="sm:col-span-2"><label htmlFor="address" className="label">العنوان بالتفصيل *</label><textarea id="address" name="address" rows={3} required placeholder="المنطقة، الشارع، رقم العمارة، الدور، الشقة" className="field" {...aria("address")} />{err("address")}</div>
            <div className="sm:col-span-2"><label htmlFor="notes" className="label">ملاحظات (اختياري)</label><textarea id="notes" name="notes" rows={2} placeholder="مثلاً: تغليف هدية، أو وقت مناسب للتوصيل" className="field" /></div>
          </div>
        </fieldset>

        <fieldset className="rounded-[2rem] border border-sand/70 bg-white/50 p-6 sm:p-8">
          <legend className="px-2 text-xl font-bold">طريقة الدفع</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {([["cod", "الدفع عند الاستلام", "ادفعي كاش لمندوب الشحن"], ["instapay", "إنستاباي / محفظة إلكترونية", "هنبعتلك بيانات التحويل على واتساب"]] as const).map(([v, t, d]) => (
              <label key={v} className={`flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition ${payment === v ? "border-gold bg-gold-soft/40" : "border-sand"}`}>
                <input type="radio" name="payment" value={v} checked={payment === v} onChange={() => setPayment(v)} className="mt-1 accent-[#A8823A]" />
                <span><b className="block">{t}</b><span className="text-sm text-muted">{d}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="h-fit space-y-4 rounded-[2rem] bg-cream p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-xl font-bold">طلبك ({lines.length})</h2>
        <ul className="max-h-72 space-y-4 overflow-y-auto">
          {lines.map((l) => (
            <li key={`${l.productId}-${l.color}`} className="flex items-center gap-3">
              <div className="relative"><ProductArt art={l.art} gem={l.gem} metal={l.metal} className="h-16 w-16 rounded-xl" /><span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs text-ivory">{l.quantity}</span></div>
              <div className="flex-1 text-sm"><p className="font-bold">{l.name}</p><p className="text-muted">{l.color}</p></div>
              <span className="text-sm font-bold">{formatPrice(l.price * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="space-y-2 border-t border-sand pt-4">
          <div className="flex justify-between"><span>الإجمالي الفرعي</span><span>{formatPrice(subtotal)}</span></div>
          <div className="flex justify-between"><span>الشحن</span><span>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</span></div>
          <div className="flex justify-between border-t border-sand pt-3 text-lg font-bold"><span>الإجمالي</span><span className="text-gold">{formatPrice(total)}</span></div>
        </div>
        {formError ? <p role="alert" className="rounded-xl bg-blush p-3 text-sm text-rose-deep">{formError}</p> : null}
        <button type="submit" disabled={submitting} className="btn-gold w-full !py-4 text-base">{submitting ? "جارٍ تأكيد الطلب..." : "تأكيد الطلب"}</button>
        <p className="text-center text-xs text-muted">بالضغط على تأكيد الطلب أنتِ توافقين على سياسة الشحن والاستبدال.</p>
      </aside>
    </form>
  );
}
