import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  getProductBrandHref,
  productBrands,
  products,
} from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Manufacturers",
  description:
    "Explore ARI Armaturen product ranges listed in the Quantum India Engineering catalogue.",
};

const brandDescriptions: Record<string, string> = {
  "ARI Armaturen":
    "Valve and steam-system equipment including control valves, steam traps, check valves, pressure reducing valves, safety valves and strainers.",
};

export default function BrandsPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-navy-950">Manufacturers</li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">Manufacturer portfolio</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Product ranges from ARI Armaturen.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Browse the manufacturer product range represented in our catalogue.
              Availability and supporting documents are confirmed for each enquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-7 max-w-3xl">
            <span className="eyebrow">Brands in the catalogue</span>
            <h2 className="section-title mt-4 text-navy-950">
              Find a manufacturer, then explore its product range.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Manufacturer names identify the product lines shown here. Ask
              our team to confirm the exact model, supply status and supporting
              documents for your project.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
            {productBrands.map((brand) => {
              const brandProducts = products.filter(
                (product) => product.brand === brand,
              );
              const categories = Array.from(
                new Set(brandProducts.map((product) => product.category)),
              );

              return (
                <article
                  key={brand}
                  className="flex flex-col rounded-lg border border-steel-200 bg-white p-6 sm:p-8"
                >
                  <div className="mb-6 flex h-20 items-center border-b border-steel-100 pb-5">
                    <Image
                      src={withPublicBasePath("/partners/ari-logo.svg")}
                      alt="ARI Armaturen"
                      width={220}
                      height={70}
                      sizes="220px"
                      className="h-14 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                    Manufacturer
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950">
                    {brand}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel-700">
                    {brandDescriptions[brand]}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-steel-500">
                    {brandProducts.length} listed products
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <span
                        key={category}
                        className="border border-steel-200 bg-paper px-3 py-1.5 text-xs font-medium text-steel-700"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                      Products in this catalogue
                    </h4>
                    <ul className="mt-2 divide-y divide-steel-100 border-y border-steel-100">
                      {brandProducts.slice(0, 3).map((product) => (
                        <li key={product.slug}>
                          <Link
                            href={`/products/${product.slug}`}
                            className="group flex items-center justify-between gap-3 py-3"
                          >
                            <span>
                              <span className="block text-[0.65rem] font-semibold text-steel-500">
                                {product.category}
                              </span>
                              <span className="mt-1 block text-sm font-semibold text-navy-950 group-hover:text-orange-600">
                                {product.name}
                              </span>
                            </span>
                            <ArrowUpRight
                              size={15}
                              className="shrink-0 text-steel-500 group-hover:text-orange-600"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={getProductBrandHref(brand)}
                    className="mt-6 inline-flex items-center gap-2 border-t border-steel-100 pt-5 text-sm font-bold text-navy-950 hover:text-orange-600"
                  >
                    Browse all {brandProducts.length} {brand} products{" "}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
            <article className="flex flex-col rounded-lg border border-dashed border-steel-300 bg-gradient-to-b from-navy-950/[0.03] to-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                Distributor certificate
              </p>
              <div className="mt-5 flex min-h-[220px] items-center justify-center border border-steel-200 bg-paper px-6 text-center">
                <div>
                  <h3 className="text-lg font-bold text-navy-950">Certificate to be provided</h3>
                  <p className="mt-2 text-sm leading-6 text-steel-500">
                    Approved distributor certificate placeholder.
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-steel-500">
                No authorization or certificate claim is displayed until approved documentation is supplied.
              </p>
            </article>
          </div>

          <p className="mt-6 text-xs leading-5 text-steel-500">
            Brand references do not imply a specific authorization or
            distributorship. Confirm current supply and warranty terms for
            each enquiry.
          </p>
        </div>
      </section>
    </main>
  );
}
