import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { FeaturedProduct, ImageCard } from "@/types/site";

export function ProductCategoryGrid({
  categories,
}: {
  categories: ImageCard[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.title}
          href={category.href}
          className="group overflow-hidden border border-steel-200 bg-white"
        >
          <div className="relative aspect-[1.35] overflow-hidden bg-white">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                category.imageFit === "contain"
                  ? "object-contain p-5"
                  : "object-cover"
              }`}
            />
          </div>
          <div className="p-6">
            <h2 className="text-xl font-bold text-navy-950">
              {category.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-steel-700">
              {category.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-navy-950 group-hover:text-orange-600">
              Explore category <ArrowRight size={15} aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ProductGrid({ products }: { products: FeaturedProduct[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {products.map((product) => (
        <Link
          key={product.name}
          href={product.href}
          className="group border border-steel-200 bg-white transition-shadow hover:shadow-lg"
        >
          <div className="relative aspect-[1.25] overflow-hidden bg-white">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-700">
              {product.category}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <h2 className="text-lg font-bold text-navy-950">
              {product.name}
            </h2>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-steel-200 text-navy-950 transition-colors group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
