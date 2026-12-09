import { NextResponse } from "next/server";
import { productFiltersSchema } from "@/lib/validators";
import { listProducts } from "@/server/products";
import { handleApiError } from "@/lib/http";

/** Product search, used by the header's live search. */
export async function GET(req: Request) {
  try {
    const params = Object.fromEntries(new URL(req.url).searchParams);
    const filters = productFiltersSchema.parse(params);
    const result = listProducts({ ...filters, pageSize: 6 });
    return NextResponse.json({
      total: result.total,
      items: result.items.map((p) => ({ slug: p.slug, name: p.name, price: p.price, art: p.art, gem: p.gem, metal: p.colors[0]?.metal ?? "gold" })),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
