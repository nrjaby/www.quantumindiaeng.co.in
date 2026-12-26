import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";
import {
  getProductCategoryHref,
  productCategories,
  products,
} from "@/data/products";

const categoryCards = productCategories.map((title) => {
  const category = homeContent.categories.find((item) => item.title === title);
  if (!category) {
    throw new Error(`Missing homepage presentation for product category "${title}".`);
  }
  return { ...category, href: getProductCategoryHref(title) };
});

function getProductEnquiryHref(
  product: (typeof homeContent.products)[number],
) {
  const catalogueProduct = products.find(
    (item) => item.name === product.name && item.brand === product.brand,
  );
  const modelNumber =
    catalogueProduct?.specifications.find((specification) =>
      /^model(?: number| no\.?)?$/i.test(specification.label),
    )?.value ?? product.name;

  return `/contact?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}&model=${encodeURIComponent(modelNumber)}#enquiry`;
}

export function ProductSections() {
  return (
    <>
      <section id="products" className="scroll-mt-[72px] bg-white py-16 sm:py-[88px]">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Product categories</span>
              <h2 className="section-title mt-4 text-navy-950">
                Find the right product range for your application.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">
                Browse the categories currently listed in the Quantum India
                Engineering catalogue.
              </p>
            </div>
            <Link
              href="/products/categories"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              View all categories <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {categoryCards.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden border border-steel-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[1.45] overflow-hidden bg-paper">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                      category.imageFit === "contain"
                        ? "object-contain p-5"
                        : "object-cover"
                    }`}
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-navy-950">
                    {category.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-steel-700">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-navy-950 group-hover:text-orange-600">
                    Explore category <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="featured-products"
        className="scroll-mt-[72px] bg-paper py-16 sm:py-[88px]"
      >
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Featured products</span>
              <h2 className="section-title mt-4 text-navy-950">
                Selected products from the catalogue.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">
                Product imagery is illustrative. Confirm model details,
                availability and specifications with our team.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              Browse all products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {homeContent.products.map((product) => (
              <article
                key={product.name}
                className="flex min-h-[430px] flex-col overflow-hidden border border-steel-200 bg-white transition-shadow hover:shadow-md"
              >
                <Link
                  href={product.href}
                  aria-label={`View ${product.name}`}
                  className="group relative block aspect-[1.2] overflow-hidden bg-paper"
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt ?? `${product.name} product image`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
                    <span className="text-orange-600">{product.brand}</span>
                    <span aria-hidden="true">/</span>
                    <span>{product.category}</span>
                  </div>
                  <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
                    Model
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-navy-950">
                    <Link href={product.href} className="hover:text-orange-600">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-steel-700">
                    {product.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-steel-100 pt-4">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-2 text-xs font-bold text-navy-950 hover:text-orange-600"
                    >
                      View Product <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={getProductEnquiryHref(product)}
                      className="text-xs font-bold text-orange-600 hover:text-navy-950"
                    >
                      Request Quote <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-steel-500">
            Manufacturer names identify catalogue products; confirm current
            availability and product documentation for each enquiry.
          </p>
        </div>
      </section>
    </>
  );
}
