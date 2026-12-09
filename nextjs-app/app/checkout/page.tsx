import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "إتمام الطلب" };

export default function CheckoutPage() {
  return (
    <div className="container-lux py-14">
      <h1 className="mb-3 text-center text-4xl font-bold">إتمام الطلب</h1>
      <p className="mb-10 text-center text-muted">خطوة واحدة وتوصلك قطعتك المفضلة لحد باب البيت.</p>
      <CheckoutForm />
    </div>
  );
}
