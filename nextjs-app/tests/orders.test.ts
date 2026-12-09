import { beforeEach, describe, expect, it } from "vitest";
import type { DatabaseSync } from "node:sqlite";
import { openDatabase } from "@/lib/db";
import { createOrder, getOrderByNumber, OrderError } from "@/server/orders";
import { getProductBySlug, listProducts } from "@/server/products";
import { checkoutSchema } from "@/lib/validators";

let db: DatabaseSync;
beforeEach(() => {
  db = openDatabase(":memory:");
});

const customer = { customerName: "سارة أحمد", phone: "01012345678", email: "", city: "القاهرة", address: "شارع التسعين، التجمع الخامس", notes: "", paymentMethod: "cod" as const };

describe("listProducts", () => {
  it("filters by category and price range", () => {
    const r = listProducts({ category: "rings", maxPrice: 900 }, db);
    expect(r.total).toBeGreaterThan(0);
    expect(r.items.every((p) => p.category === "rings" && p.price <= 900)).toBe(true);
  });
  it("searches by Arabic name", () => {
    const r = listProducts({ q: "لؤلؤ" }, db);
    expect(r.items.some((p) => p.name.includes("لؤلؤ") || p.description.includes("لؤلؤ"))).toBe(true);
  });
  it("sorts by price ascending", () => {
    const prices = listProducts({ sort: "price-asc", pageSize: 50 }, db).items.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

describe("createOrder", () => {
  it("prices from the database, decrements stock and hides the order without its token", () => {
    const p = getProductBySlug("pearl-halo-ring", db)!;
    const input = checkoutSchema.parse({ ...customer, items: [{ productId: p.id, color: p.colors[0].name, quantity: 2 }] });
    const order = createOrder(input, db);
    expect(order.subtotal).toBe(p.price * 2);
    expect(order.total).toBe(order.subtotal + order.shipping);
    expect(getProductBySlug("pearl-halo-ring", db)!.stock).toBe(p.stock - 2);
    expect(getOrderByNumber(order.number, "wrong-token", db)).toBeNull();
    expect(getOrderByNumber(order.number, order.accessToken, db)?.number).toBe(order.number);
  });
  it("rejects a color the product does not come in", () => {
    const p = getProductBySlug("layered-coin-necklace", db)!;
    const input = checkoutSchema.parse({ ...customer, items: [{ productId: p.id, color: "فضي", quantity: 1 }] });
    expect(() => createOrder(input, db)).toThrow(OrderError);
  });
  it("rejects more than the available stock", () => {
    const p = getProductBySlug("emerald-pendant-necklace", db)!; // stock 6
    const input = checkoutSchema.parse({ ...customer, items: [{ productId: p.id, color: p.colors[0].name, quantity: 7 }] });
    expect(() => createOrder(input, db)).toThrow(/الكمية المتاحة/);
  });
});

describe("checkoutSchema", () => {
  it("rejects an invalid Egyptian phone", () => {
    const r = checkoutSchema.safeParse({ ...customer, phone: "12345", items: [{ productId: 1, color: "ذهبي", quantity: 1 }] });
    expect(r.success).toBe(false);
  });
});
