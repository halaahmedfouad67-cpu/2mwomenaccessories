export type Metal = "gold" | "silver" | "rose";

export type ArtKind =
  | "ring"
  | "bracelet"
  | "necklace"
  | "earrings"
  | "hairclip"
  | "anklet"
  | "brooch";

export interface ColorOption {
  name: string; // Arabic label, e.g. "ذهبي"
  metal: Metal;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  art: ArtKind;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string; // category slug
  art: ArtKind;
  gem: string; // hex color of the stone used in the illustration
  description: string;
  details: string[];
  material: string;
  price: number; // EGP
  compareAtPrice: number | null; // original price when on sale
  colors: ColorOption[];
  images: string[]; // optional real photo URLs; illustrations are used when empty
  isNew: boolean;
  isFeatured: boolean;
  stock: number;
  createdAt: string;
}

export interface CartLine {
  productId: number;
  slug: string;
  name: string;
  art: ArtKind;
  gem: string;
  color: string;
  metal: Metal;
  price: number;
  quantity: number;
  image?: string;
}

export const SORTS = ["newest", "price-asc", "price-desc", "featured"] as const;
export type Sort = (typeof SORTS)[number];

export interface ProductFilters {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  sort?: Sort;
  page?: number;
  pageSize?: number;
}
