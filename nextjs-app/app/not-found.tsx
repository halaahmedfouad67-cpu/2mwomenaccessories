import Link from "next/link";
import ProductArt from "@/components/ProductArt";

export default function NotFound() {
  return (
    <div className="container-lux py-24 text-center">
      <ProductArt art="earrings" className="mx-auto h-44 w-44 rounded-full" />
      <h1 className="mt-8 text-4xl font-bold">الصفحة غير موجودة</h1>
      <p className="mt-3 text-muted">يبدو إن القطعة اللي بتدوري عليها مش هنا.</p>
      <Link href="/shop" className="btn-gold mt-8">العودة للمتجر</Link>
    </div>
  );
}
