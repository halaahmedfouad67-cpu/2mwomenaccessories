import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validators";
import { createOrder } from "@/server/orders";
import { handleApiError, isSameOrigin } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "طلب غير مسموح" }, { status: 403 });
  if (!rateLimit(`order:${clientIp(req)}`, 10, 60_000)) {
    return NextResponse.json({ error: "محاولات كثيرة، انتظري دقيقة ثم حاولي مرة أخرى" }, { status: 429 });
  }
  try {
    const body = await req.json().catch(() => null);
    const input = checkoutSchema.parse(body);
    const order = createOrder(input);
    return NextResponse.json({ number: order.number, token: order.accessToken, total: order.total }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
