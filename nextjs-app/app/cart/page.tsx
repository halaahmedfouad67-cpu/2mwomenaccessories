import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "سلة المشتريات" };

export default function CartPage() {
  return (
    <div className="container-lux py-14">
      <h1 className="mb-10 text-center text-4xl font-bold">سلة المشتريات</h1>
      <CartView />
    </div>
  );
}
