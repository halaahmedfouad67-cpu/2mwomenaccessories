import { z } from "zod";
import { SORTS } from "./types";

export const productFiltersSchema = z.object({
  q: z.string().trim().max(80).optional().catch(undefined),
  category: z.string().regex(/^[a-z-]+$/).optional().catch(undefined),
  minPrice: z.coerce.number().int().min(0).optional().catch(undefined),
  maxPrice: z.coerce.number().int().min(0).optional().catch(undefined),
  onSale: z.enum(["1"]).transform(() => true).optional().catch(undefined),
  sort: z.enum(SORTS).optional().catch(undefined),
  page: z.coerce.number().int().min(1).max(1000).optional().catch(undefined),
});

const egyptPhone = /^(\+?20|0)?1[0125]\d{8}$/;

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(3, "من فضلك اكتبي الاسم بالكامل").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => egyptPhone.test(v), "رقم الموبايل غير صحيح"),
  email: z.string().trim().email("البريد الإلكتروني غير صحيح").max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "اختاري المحافظة").max(40),
  address: z.string().trim().min(8, "من فضلك اكتبي العنوان بالتفصيل").max(300),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  paymentMethod: z.enum(["cod", "instapay"]),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        color: z.string().trim().min(1).max(30),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, "السلة فارغة")
    .max(30),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "من فضلك اكتبي الاسم").max(80),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  email: z.string().trim().email("البريد الإلكتروني غير صحيح").max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "اكتبي عنوان الرسالة").max(120),
  message: z.string().trim().min(10, "الرسالة قصيرة جدًا").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
