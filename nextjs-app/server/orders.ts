import "server-only";
import { randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { getDb } from "@/lib/db";
import type { CheckoutInput } from "@/lib/validators";
import { getProductsByIds } from "./products";
import { computeTotals } from "./pricing";

export class OrderError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export interface OrderSummary {
  number: string;
  accessToken: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  createdAt: string;
  items: { name: string; color: string; unitPrice: number; quantity: number }[];
}

function newOrderNumber() {
  const d = new Date();
  const ymd = `${d.getFullYear() % 100}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `LW-${ymd}-${randomInt(1000, 9999)}${randomInt(10, 99)}`;
}

/**
 * Creates an order. Prices always come from the database, never from the client,
 * and stock is checked and decremented inside one transaction.
 */
export function createOrder(input: CheckoutInput, db: DatabaseSync = getDb()): OrderSummary {
  const ids = [...new Set(input.items.map((i) => i.productId))];
  const products = new Map(getProductsByIds(ids, db).map((p) => [p.id, p]));

  const lines = input.items.map((item) => {
    const p = products.get(item.productId);
    if (!p) throw new OrderError("أحد المنتجات في السلة لم يعد متاحًا");
    if (!p.colors.some((c) => c.name === item.color)) throw new OrderError(`اللون المختار غير متاح لـ ${p.name}`);
    return { product: p, color: item.color, quantity: item.quantity, unitPrice: p.price };
  });

  const qtyByProduct = new Map<number, number>();
  for (const l of lines) qtyByProduct.set(l.product.id, (qtyByProduct.get(l.product.id) ?? 0) + l.quantity);
  for (const [id, qty] of qtyByProduct) {
    const p = products.get(id)!;
    if (p.stock < qty) throw new OrderError(`الكمية المتاحة من ${p.name} هي ${p.stock} فقط`, 409);
  }

  const totals = computeTotals(lines);
  const number = newOrderNumber();
  const accessToken = randomBytes(16).toString("hex");

  db.exec("BEGIN IMMEDIATE");
  try {
    const res = db
      .prepare(`INSERT INTO orders (number, access_token, customer_name, phone, email, city, address, notes, payment_method, subtotal, shipping, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(number, accessToken, input.customerName, input.phone, input.email || null, input.city, input.address, input.notes || null,
        input.paymentMethod, totals.subtotal, totals.shipping, totals.total);
    const orderId = Number(res.lastInsertRowid);
    const insertItem = db.prepare(
      "INSERT INTO order_items (order_id, product_id, name, color, unit_price, quantity) VALUES (?, ?, ?, ?, ?, ?)",
    );
    const decrement = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?");
    for (const l of lines) insertItem.run(orderId, l.product.id, l.product.name, l.color, l.unitPrice, l.quantity);
    for (const [id, qty] of qtyByProduct) {
      const r = decrement.run(qty, id, qty);
      if (r.changes !== 1) throw new OrderError("نفدت الكمية أثناء إتمام الطلب، حاولي مرة أخرى", 409);
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }

  return getOrderByNumber(number, accessToken, db)!;
}

/** Returns an order only when the caller holds its private access token. */
export function getOrderByNumber(number: string, token: string, db: DatabaseSync = getDb()): OrderSummary | null {
  const o = db.prepare("SELECT * FROM orders WHERE number = ?").get(number) as Record<string, string | number> | undefined;
  if (!o) return null;
  const a = Buffer.from(String(o.access_token));
  const b = Buffer.from(token);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const items = db
    .prepare("SELECT name, color, unit_price AS unitPrice, quantity FROM order_items WHERE order_id = ?")
    .all(o.id)
    .map((r) => ({ ...r })) as unknown as OrderSummary["items"];
  return {
    number: String(o.number),
    accessToken: String(o.access_token),
    customerName: String(o.customer_name),
    phone: String(o.phone),
    city: String(o.city),
    address: String(o.address),
    paymentMethod: String(o.payment_method),
    subtotal: Number(o.subtotal),
    shipping: Number(o.shipping),
    total: Number(o.total),
    status: String(o.status),
    createdAt: String(o.created_at),
    items,
  };
}
