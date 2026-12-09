"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) return <p className="mt-8 font-bold text-gold" role="status">شكرًا لاشتراكك! هنبعتلك أحدث العروض أول بأول ✦</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="nl-email" className="sr-only">البريد الإلكتروني</label>
      <input id="nl-email" type="email" required placeholder="بريدك الإلكتروني" className="field flex-1 !rounded-full" dir="ltr" />
      <button className="btn-dark">اشتركي</button>
    </form>
  );
}
