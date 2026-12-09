"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrors({});
    setFormError("");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.fieldErrors ?? {});
        setFormError(data.error ?? "تعذر إرسال الرسالة");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setFormError("تعذر الاتصال، حاولي مرة أخرى");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return <p role="status" className="mt-8 rounded-2xl bg-gold-soft/60 p-6 text-center font-bold">وصلتنا رسالتك، شكرًا لكِ! هنرد عليكي في أقرب وقت ✦</p>;
  }
  const err = (k: string) => (errors[k] ? <p className="mt-1 text-sm text-rose-deep">{errors[k]}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="c-name" className="label">الاسم *</label><input id="c-name" name="name" required className="field" aria-invalid={!!errors.name || undefined} />{err("name")}</div>
      <div><label htmlFor="c-phone" className="label">رقم الموبايل</label><input id="c-phone" name="phone" type="tel" dir="ltr" className="field text-right" /></div>
      <div className="sm:col-span-2"><label htmlFor="c-email" className="label">البريد الإلكتروني</label><input id="c-email" name="email" type="email" dir="ltr" className="field text-right" aria-invalid={!!errors.email || undefined} />{err("email")}</div>
      <div className="sm:col-span-2"><label htmlFor="c-subject" className="label">الموضوع *</label><input id="c-subject" name="subject" required className="field" aria-invalid={!!errors.subject || undefined} />{err("subject")}</div>
      <div className="sm:col-span-2"><label htmlFor="c-message" className="label">رسالتك *</label><textarea id="c-message" name="message" rows={5} required className="field" aria-invalid={!!errors.message || undefined} />{err("message")}</div>
      {formError ? <p role="alert" className="text-sm text-rose-deep sm:col-span-2">{formError}</p> : null}
      <button disabled={status === "sending"} className="btn-gold sm:col-span-2">{status === "sending" ? "جارٍ الإرسال..." : "إرسال الرسالة"}</button>
    </form>
  );
}
