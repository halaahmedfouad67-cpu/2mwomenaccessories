import "server-only";
import type { DatabaseSync, SQLInputValue } from "node:sqlite";
import { getDb } from "@/lib/db";
import type { Product, ProductFilters } from "@/lib/types";

interface ProductRow {
  id: number;
  slug: string;
  name: string;
  category: string;
  art: string;
  gem: string;
  description: string;
  details: string;
  material: string;
  price: number;
  compare_at_price: number | null;
  colors: string;
  images: string;
  is_new: number;
  is_featured: number;
  stock: number;
  created_at: string;
}

function toProduct(r: ProductRow): Product {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    category: r.category,
    art: r.art as Product["art"],
    gem: r.gem,
    description: r.description,
    details: JSON.parse(r.details),
    material: r.material,
    price: r.price,
    compareAtPrice: r.compare_at_price,
    colors: JSON.parse(r.colors),
    images: JSON.parse(r.images),
    isNew: r.is_new === 1,
    isFeatured: r.is_featured === 1,
    stock: r.stock,
    createdAt: r.created_at,
  };
}

const ORDER_BY: Record<NonNullable<ProductFilters["sort"]>, string> = {
  newest: "created_at DESC",
  "price-asc": "price ASC",
  "price-desc": "price DESC",
  featured: "is_featured DESC, created_at DESC",
};

export function listProducts(filters: ProductFilters = {}, db: DatabaseSync = getDb()) {
  const where: string[] = [];
  const params: SQLInputValue[] = [];

  if (filters.q) {
    const terms = filters.q.split(/\s+/).filter(Boolean).slice(0, 5);
    for (const t of terms) {
      where.push("(name LIKE ? OR description LIKE ? OR material LIKE ?)");
      const like = `%${t.replace(/[%_]/g, "")}%`;
      params.push(like, like, like);
    }
  }
  if (filters.category) {
    where.push("category = ?");
    params.push(filters.category);
  }
  if (filters.minPrice != null) {
    where.push("price >= ?");
    params.push(filters.minPrice);
  }
  if (filters.maxPrice != null) {
    where.push("price <= ?");
    params.push(filters.maxPrice);
  }
  if (filters.onSale) where.push("compare_at_price IS NOT NULL AND compare_at_price > price");

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const pageSize = filters.pageSize ?? 12;
  const page = filters.page ?? 1;

  const { n: total } = db.prepare(`SELECT COUNT(*) AS n FROM products ${whereSql}`).get(...params) as { n: number };
  const rows = db
    .prepare(`SELECT * FROM products ${whereSql} ORDER BY ${ORDER_BY[filters.sort ?? "featured"]}, id ASC LIMIT ? OFFSET ?`)
    .all(...params, pageSize, (page - 1) * pageSize) as unknown as ProductRow[];

  return { items: rows.map(toProduct), total, page, pageSize, pages: Math.max(1, Math.ceil(total / pageSize)) };
}

export function getProductBySlug(slug: string, db: DatabaseSync = getDb()): Product | null {
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug) as ProductRow | undefined;
  return row ? toProduct(row) : null;
}

export function getProductsByIds(ids: number[], db: DatabaseSync = getDb()): Product[] {
  if (ids.length === 0) return [];
  const rows = db
    .prepare(`SELECT * FROM products WHERE id IN (${ids.map(() => "?").join(",")})`)
    .all(...ids) as unknown as ProductRow[];
  return rows.map(toProduct);
}

export function getRelatedProducts(product: Product, limit = 4, db: DatabaseSync = getDb()): Product[] {
  const rows = db
    .prepare("SELECT * FROM products WHERE category = ? AND id != ? ORDER BY is_featured DESC, created_at DESC LIMIT ?")
    .all(product.category, product.id, limit) as unknown as ProductRow[];
  return rows.map(toProduct);
}

export function getNewArrivals(limit = 8, db: DatabaseSync = getDb()) {
  const rows = db.prepare("SELECT * FROM products ORDER BY created_at DESC LIMIT ?").all(limit) as unknown as ProductRow[];
  return rows.map(toProduct);
}

export function getOnSale(limit = 4, db: DatabaseSync = getDb()) {
  const rows = db
    .prepare(
      "SELECT * FROM products WHERE compare_at_price > price ORDER BY (compare_at_price - price) * 1.0 / compare_at_price DESC LIMIT ?",
    )
    .all(limit) as unknown as ProductRow[];
  return rows.map(toProduct);
}

export function getFeatured(limit = 8, db: DatabaseSync = getDb()) {
  const rows = db
    .prepare("SELECT * FROM products WHERE is_featured = 1 ORDER BY created_at DESC LIMIT ?")
    .all(limit) as unknown as ProductRow[];
  return rows.map(toProduct);
}

export function getPriceBounds(db: DatabaseSync = getDb()) {
  const r = db.prepare("SELECT MIN(price) AS min, MAX(price) AS max FROM products").get() as { min: number | null; max: number | null };
  return { min: r.min ?? 0, max: r.max ?? 0 }; // plain object: sqlite rows have a null prototype
}

export function countByCategory(db: DatabaseSync = getDb()): Record<string, number> {
  const rows = db.prepare("SELECT category, COUNT(*) AS n FROM products GROUP BY category").all() as unknown as {
    category: string;
    n: number;
  }[];
  return Object.fromEntries(rows.map((r) => [r.category, r.n]));
}
