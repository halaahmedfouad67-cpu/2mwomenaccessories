export const site = {
  name: "2M",
  latinName: "WOMEN ACCESSORIES",
  tagline: "إكسسوارات راقية لكل لحظة",
  description: "2M متجر إكسسوارات حريمي راقية: خواتم، أساور، سلاسل، حلقان وإكسسوارات شعر بتصاميم أنيقة وخامات مضمونة وتوصيل لكل محافظات مصر.",
  phone: "+20 100 000 0000",
  email: "hello@2mstore.com",
  address: "القاهرة، مصر",
  hours: "يوميًا من 11 صباحًا حتى 11 مساءً",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201000000000",
  social: { instagram: "#", facebook: "#", tiktok: "#" },
};

export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/shop?onSale=1", label: "العروض" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصلي معنا" },
];

export const governorates = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الشرقية", "الدقهلية", "الغربية", "المنوفية", "البحيرة", "كفر الشيخ",
  "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر",
  "أسوان", "البحر الأحمر", "مطروح", "شمال سيناء", "جنوب سيناء", "الوادي الجديد",
];
