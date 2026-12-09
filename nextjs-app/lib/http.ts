import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { OrderError } from "@/server/orders";

/** Maps known errors to friendly JSON; logs everything else without leaking details. */
export function handleApiError(err: unknown) {
  if (err instanceof ZodError) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of err.issues) {
      const key = issue.path.join(".") || "form";
      fieldErrors[key] ??= issue.message;
    }
    return NextResponse.json({ error: "من فضلك راجعي البيانات المدخلة", fieldErrors }, { status: 422 });
  }
  if (err instanceof OrderError) return NextResponse.json({ error: err.message }, { status: err.status });
  console.error("[api] unexpected error", err);
  return NextResponse.json({ error: "حدث خطأ غير متوقع، حاولي مرة أخرى" }, { status: 500 });
}

/** Rejects cross-site form posts (basic CSRF protection for JSON endpoints). */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
