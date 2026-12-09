"use client";

export default function QuantityInput({ value, onChange, max = 10, small = false }: { value: number; onChange: (v: number) => void; max?: number; small?: boolean }) {
  const size = small ? "h-8 w-8 text-base" : "h-11 w-11 text-lg";
  return (
    <div className="inline-flex items-center rounded-full border border-sand bg-white" role="group" aria-label="الكمية">
      <button type="button" className={`${size} rounded-full transition hover:bg-beige disabled:opacity-40`} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="تقليل الكمية">−</button>
      <span className={`${small ? "w-7 text-sm" : "w-10"} text-center font-bold`} aria-live="polite">{value}</span>
      <button type="button" className={`${size} rounded-full transition hover:bg-beige disabled:opacity-40`} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="زيادة الكمية">+</button>
    </div>
  );
}
