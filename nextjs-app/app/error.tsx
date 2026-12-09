"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-lux py-24 text-center">
      <h1 className="text-3xl font-bold">حدث خطأ غير متوقع</h1>
      <p className="mt-3 text-muted">نعتذر عن الإزعاج، حاولي مرة أخرى.</p>
      <button onClick={reset} className="btn-gold mt-8">إعادة المحاولة</button>
    </div>
  );
}
