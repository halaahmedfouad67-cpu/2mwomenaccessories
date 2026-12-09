import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { saveContactMessage } from "@/server/contact";
import { handleApiError, isSameOrigin } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "طلب غير مسموح" }, { status: 403 });
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 60_000)) {
    return NextResponse.json({ error: "محاولات كثيرة، انتظري دقيقة ثم حاولي مرة أخرى" }, { status: 429 });
  }
  try {
    const input = contactSchema.parse(await req.json().catch(() => null));
    saveContactMessage(input);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
