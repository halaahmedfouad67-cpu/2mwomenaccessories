import type { Category, ColorOption, Product } from "./types";

const GOLD: ColorOption = { name: "ذهبي", metal: "gold" };
const SILVER: ColorOption = { name: "فضي", metal: "silver" };
const ROSE: ColorOption = { name: "روز جولد", metal: "rose" };

export const categories: Category[] = [
  { slug: "rings", name: "الخواتم", tagline: "لمسة رقيقة في كل إطلالة", art: "ring" },
  { slug: "bracelets", name: "الأساور", tagline: "تفاصيل تزيّن معصمك", art: "bracelet" },
  { slug: "necklaces", name: "السلاسل", tagline: "أناقة تلفت الأنظار", art: "necklace" },
  { slug: "earrings", name: "الحلقان", tagline: "بريق يكمّل ملامحك", art: "earrings" },
  { slug: "accessories", name: "إكسسوارات متنوعة", tagline: "مشابك، خلاخيل وبروشات", art: "hairclip" },
];

type Seed = Omit<Product, "id" | "createdAt" | "images"> & { daysAgo: number };

const seeds: Seed[] = [
  // Rings
  { slug: "pearl-halo-ring", name: "خاتم هالة اللؤلؤ", category: "rings", art: "ring", gem: "#F4EDE4", description: "خاتم ناعم تتوسطه لؤلؤة طبيعية محاطة بهالة من الزركون اللامع، مناسب للإطلالات اليومية والمناسبات الهادئة.", details: ["لؤلؤة مياه عذبة 6 مم", "زركون مقاوم للخدش", "مقاسات من 5 إلى 9"], material: "فضة إسترليني 925 مطلية", price: 850, compareAtPrice: null, colors: [GOLD, SILVER, ROSE], isNew: true, isFeatured: true, stock: 25, daysAgo: 2 },
  { slug: "solitaire-blush-ring", name: "خاتم سوليتير بلَش", category: "rings", art: "ring", gem: "#F2B8C6", description: "حجر وردي بقطع بيضاوي على طوق رفيع، تصميم كلاسيكي يمنح يدك حضورًا راقيًا.", details: ["حجر مورجانيت صناعي", "طوق بعرض 1.8 مم", "مقاسات من 5 إلى 9"], material: "فضة 925 مطلية بالذهب 18 قيراط", price: 1200, compareAtPrice: 1500, colors: [GOLD, ROSE], isNew: false, isFeatured: true, stock: 12, daysAgo: 20 },
  { slug: "emerald-stack-ring", name: "خاتم الزمرد المزدوج", category: "rings", art: "ring", gem: "#2E8B6E", description: "خاتمان متداخلان بحجر أخضر عميق، يُلبسان معًا أو منفصلين لإطلالة متجددة.", details: ["قطعتان في علبة واحدة", "زركون أخضر", "قابل للتنسيق مع خواتم أخرى"], material: "نحاس مطلي بالذهب مقاوم للاسوداد", price: 690, compareAtPrice: null, colors: [GOLD, SILVER], isNew: true, isFeatured: false, stock: 30, daysAgo: 5 },
  { slug: "sapphire-vintage-ring", name: "خاتم فينتدج الياقوت", category: "rings", art: "ring", gem: "#3B5BA9", description: "مستوحى من مجوهرات العشرينات، بحجر أزرق ملكي ونقوش دقيقة على الجوانب.", details: ["نقش يدوي على الطوق", "حجر ياقوت صناعي", "مقاسات من 6 إلى 8"], material: "فضة إسترليني 925", price: 980, compareAtPrice: 1250, colors: [SILVER, GOLD], isNew: false, isFeatured: false, stock: 8, daysAgo: 40 },
  { slug: "minimal-band-ring", name: "خاتم الدبلة الناعمة", category: "rings", art: "ring", gem: "#E8D9B5", description: "دبلة بسيطة بلمسة لامعة، أساسية في كل مجموعة إكسسوارات.", details: ["سطح مصقول", "مقاومة للماء", "مقاسات من 5 إلى 10"], material: "ستانلس ستيل مطلي", price: 350, compareAtPrice: null, colors: [GOLD, SILVER, ROSE], isNew: false, isFeatured: false, stock: 60, daysAgo: 60 },

  // Bracelets
  { slug: "tennis-crystal-bracelet", name: "أسورة تنس كريستال", category: "bracelets", art: "bracelet", gem: "#FFFFFF", description: "صف متصل من الكريستال اللامع بقفل آمن، القطعة المثالية للسهرات.", details: ["طول 17 سم + 2 سم وصلة", "قفل مزدوج آمن", "كريستال بقطع دائري"], material: "فضة 925 مطلية بالروديوم", price: 1450, compareAtPrice: 1800, colors: [SILVER, GOLD], isNew: false, isFeatured: true, stock: 10, daysAgo: 15 },
  { slug: "pearl-chain-bracelet", name: "أسورة سلسلة اللؤلؤ", category: "bracelets", art: "bracelet", gem: "#F4EDE4", description: "سلسلة رقيقة تتخللها لآلئ صغيرة على مسافات متساوية، أنثوية وهادئة.", details: ["5 لآلئ طبيعية", "طول قابل للتعديل", "مناسبة للاستخدام اليومي"], material: "فضة 925 مطلية بالذهب", price: 620, compareAtPrice: null, colors: [GOLD, ROSE], isNew: true, isFeatured: true, stock: 40, daysAgo: 3 },
  { slug: "cuff-rose-bracelet", name: "أسورة كاف روز", category: "bracelets", art: "bracelet", gem: "#F2B8C6", description: "أسورة مفتوحة بنهايتين من الحجر الوردي، تصميم عصري جريء وناعم في آن واحد.", details: ["قابلة للضبط على المعصم", "حجر كوارتز وردي", "عرض 4 مم"], material: "نحاس مطلي مقاوم للاسوداد", price: 540, compareAtPrice: 720, colors: [ROSE, GOLD], isNew: false, isFeatured: false, stock: 22, daysAgo: 30 },
  { slug: "charm-heart-bracelet", name: "أسورة قلوب صغيرة", category: "bracelets", art: "bracelet", gem: "#C9184A", description: "قلوب صغيرة متدلية بلون ياقوتي، هدية مثالية لمن تحبين.", details: ["3 قلوب متدلية", "علبة هدية مجانية", "طول 16 + 3 سم"], material: "ستانلس ستيل مطلي", price: 450, compareAtPrice: null, colors: [GOLD, SILVER], isNew: true, isFeatured: false, stock: 35, daysAgo: 7 },

  // Necklaces
  { slug: "drop-pearl-necklace", name: "سلسلة قطرة اللؤلؤ", category: "necklaces", art: "necklace", gem: "#F4EDE4", description: "لؤلؤة على شكل قطرة تتدلى من سلسلة ناعمة، تبرز جمال الرقبة بأبسط تفصيلة.", details: ["طول 42 + 5 سم", "لؤلؤة باروك طبيعية", "قفل لوبستر"], material: "فضة 925 مطلية بالذهب 18 قيراط", price: 1100, compareAtPrice: null, colors: [GOLD, SILVER, ROSE], isNew: true, isFeatured: true, stock: 18, daysAgo: 1 },
  { slug: "initial-heart-necklace", name: "سلسلة القلب بالحرف", category: "necklaces", art: "necklace", gem: "#F2B8C6", description: "قلادة بقلب صغير يمكن حفر الحرف الأول من اسمك عليه، قطعة شخصية بامتياز.", details: ["حفر مجاني للحرف", "طول 45 سم", "مدة التجهيز 2-3 أيام"], material: "ستانلس ستيل مطلي", price: 580, compareAtPrice: 750, colors: [GOLD, ROSE, SILVER], isNew: false, isFeatured: true, stock: 50, daysAgo: 25 },
  { slug: "emerald-pendant-necklace", name: "قلادة الزمرد الملكية", category: "necklaces", art: "necklace", gem: "#2E8B6E", description: "حجر أخضر بقطع مثمن تحيطه حبات زركون، لإطلالة مسائية فخمة.", details: ["حجر 10×8 مم", "طول 40 + 5 سم", "علبة مخملية"], material: "فضة 925 مطلية بالذهب", price: 1650, compareAtPrice: null, colors: [GOLD, SILVER], isNew: false, isFeatured: false, stock: 6, daysAgo: 45 },
  { slug: "layered-coin-necklace", name: "سلسلة العملة الطبقات", category: "necklaces", art: "necklace", gem: "#D9A441", description: "طبقتان من السلاسل بعملة محفورة، تمنح إطلالتك طابعًا عصريًا بروح كلاسيكية.", details: ["طبقتان 40 و45 سم", "عملة محفورة يدويًا", "مقاومة للماء"], material: "ستانلس ستيل مطلي بالذهب", price: 760, compareAtPrice: 950, colors: [GOLD], isNew: false, isFeatured: false, stock: 28, daysAgo: 35 },
  { slug: "sapphire-star-necklace", name: "سلسلة النجمة الزرقاء", category: "necklaces", art: "necklace", gem: "#3B5BA9", description: "نجمة صغيرة بحجر أزرق لامع، تذكير يومي بأنك تستحقين البريق.", details: ["طول 42 سم", "زركون أزرق", "مناسبة للأطفال والكبار"], material: "فضة إسترليني 925", price: 520, compareAtPrice: null, colors: [SILVER, GOLD], isNew: true, isFeatured: false, stock: 33, daysAgo: 9 },

  // Earrings
  { slug: "pearl-stud-earrings", name: "حلق لؤلؤ كلاسيك", category: "earrings", art: "earrings", gem: "#F4EDE4", description: "حلق لؤلؤ صغير لا غنى عنه، يناسب العمل والسهرة على حد سواء.", details: ["لؤلؤ 7 مم", "مسمار فضة آمن للحساسية", "زوج واحد"], material: "فضة 925", price: 390, compareAtPrice: null, colors: [GOLD, SILVER], isNew: false, isFeatured: true, stock: 70, daysAgo: 50 },
  { slug: "blush-drop-earrings", name: "حلق قطرة بلَش", category: "earrings", art: "earrings", gem: "#F2B8C6", description: "حلق متدلٍ بحجر وردي على شكل قطرة، حركته الناعمة تلفت النظر برقي.", details: ["طول 3 سم", "حجر وردي بقطع الكمثرى", "مضاد للحساسية"], material: "فضة 925 مطلية بالذهب الوردي", price: 720, compareAtPrice: 900, colors: [ROSE, GOLD], isNew: true, isFeatured: true, stock: 20, daysAgo: 4 },
  { slug: "golden-hoop-earrings", name: "حلق دائري ذهبي", category: "earrings", art: "earrings", gem: "#D9A441", description: "حلقات متوسطة الحجم بلمسة مصقولة، قطعة أساسية لكل الأوقات.", details: ["قطر 25 مم", "خفيفة الوزن", "مقاومة للاسوداد"], material: "ستانلس ستيل مطلي بالذهب 18 قيراط", price: 480, compareAtPrice: null, colors: [GOLD, SILVER], isNew: false, isFeatured: false, stock: 45, daysAgo: 28 },
  { slug: "emerald-huggie-earrings", name: "حلق هاجي زمرد", category: "earrings", art: "earrings", gem: "#2E8B6E", description: "حلق صغير يحتضن شحمة الأذن بحجر أخضر، أنيق ومريح طوال اليوم.", details: ["قطر 12 مم", "زركون أخضر", "قفل بالضغط"], material: "فضة 925 مطلية", price: 560, compareAtPrice: 700, colors: [GOLD, SILVER], isNew: false, isFeatured: false, stock: 15, daysAgo: 18 },

  // Accessories
  { slug: "pearl-hair-clip", name: "مشبك شعر اللؤلؤ", category: "accessories", art: "hairclip", gem: "#F4EDE4", description: "مشبك معدني مرصّع باللؤلؤ يضيف لمسة عروس على أي تسريحة.", details: ["طول 7 سم", "قبضة قوية للشعر الكثيف", "لؤلؤ صناعي فاخر"], material: "سبيكة معدنية مطلية", price: 290, compareAtPrice: 380, colors: [GOLD, SILVER], isNew: true, isFeatured: true, stock: 55, daysAgo: 6 },
  { slug: "dainty-anklet", name: "خلخال ناعم", category: "accessories", art: "anklet", gem: "#F2B8C6", description: "خلخال رقيق بخرزات صغيرة، مثالي لأيام الصيف والإجازات.", details: ["طول 22 + 4 سم", "مقاوم للماء", "خرز وردي"], material: "ستانلس ستيل مطلي", price: 260, compareAtPrice: null, colors: [GOLD, ROSE, SILVER], isNew: false, isFeatured: false, stock: 48, daysAgo: 22 },
  { slug: "flower-brooch", name: "بروش الوردة", category: "accessories", art: "brooch", gem: "#F2B8C6", description: "بروش على شكل زهرة بحجر في المنتصف، يرتقي بالبليزر أو الحجاب أو الفستان.", details: ["قطر 4 سم", "دبوس آمن", "يصلح للحجاب"], material: "سبيكة مطلية بالذهب", price: 340, compareAtPrice: 420, colors: [GOLD, SILVER], isNew: false, isFeatured: true, stock: 26, daysAgo: 12 },
  { slug: "crystal-hair-clip", name: "مشبك كريستال سهرة", category: "accessories", art: "hairclip", gem: "#BFD7EA", description: "مشبك لامع بأحجار كريستال زرقاء فاتحة، لمسة نهائية لإطلالات المناسبات.", details: ["طول 8 سم", "كريستال بقطع ماركيز", "علبة هدية"], material: "سبيكة مطلية بالروديوم", price: 380, compareAtPrice: null, colors: [SILVER, GOLD], isNew: true, isFeatured: false, stock: 19, daysAgo: 10 },
  { slug: "pearl-anklet", name: "خلخال اللؤلؤ", category: "accessories", art: "anklet", gem: "#F4EDE4", description: "خلخال بحبات لؤلؤ متناثرة على سلسلة ذهبية، أنثوي وساحر.", details: ["طول 23 + 3 سم", "لؤلؤ مياه عذبة", "قفل لوبستر"], material: "فضة 925 مطلية بالذهب", price: 410, compareAtPrice: null, colors: [GOLD], isNew: false, isFeatured: false, stock: 17, daysAgo: 33 },
  { slug: "emerald-brooch", name: "بروش الزمرد الكلاسيكي", category: "accessories", art: "brooch", gem: "#2E8B6E", description: "بروش فاخر بحجر أخضر ونقوش زهرية دقيقة، قطعة تراثية بلمسة معاصرة.", details: ["قطر 3.5 سم", "دبوس مزدوج", "زركون أخضر"], material: "سبيكة مطلية بالذهب", price: 470, compareAtPrice: 590, colors: [GOLD], isNew: false, isFeatured: false, stock: 9, daysAgo: 55 },
];

export function buildSeedProducts(now = new Date()): Omit<Product, "id">[] {
  return seeds.map(({ daysAgo, ...p }) => ({
    ...p,
    images: [],
    createdAt: new Date(now.getTime() - daysAgo * 86_400_000).toISOString(),
  }));
}

export const SHIPPING_FEE = 60;
export const FREE_SHIPPING_THRESHOLD = 1500;
