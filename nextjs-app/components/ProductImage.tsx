import Image from "next/image";
import ProductArt from "./ProductArt";
import type { Metal, Product } from "@/lib/types";

/** Shows the uploaded photo when there is one, otherwise the vector illustration. */
export default function ProductImage({ product, metal, variant = 0, className = "", sizes = "(min-width:1024px) 25vw, 50vw", priority = false }: {
  product: Pick<Product, "art" | "gem" | "name" | "images" | "colors">;
  metal?: Metal;
  variant?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const photo = product.images[variant];
  if (photo) {
    return (
      <div className={`relative ${className}`}>
        <Image src={photo} alt={product.name} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return <ProductArt art={product.art} gem={product.gem} metal={metal ?? product.colors[0]?.metal} variant={variant} className={className} title={product.name} />;
}
