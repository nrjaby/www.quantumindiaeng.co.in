import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LightPageHero } from "@/components/common/page-hero";
import {
  getProductBrandHref,
  productBrands,
  products,
} from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Manufacturers",
  description:
    "Explore ARI Armaturen and Rotex product ranges listed in the Quantum India Engineering catalogue.",
};

const brandDescriptions: Record<string, string> = {
  "ARI Armaturen":
    "Valve and steam-system equipment including control valves, steam traps, check valves, pressure reducing valves, safety valves and strainers.",
  Rotex:
    "Electro-pneumatic and smart valve positioners with options for linear and rotary actuators.",
};

export default function BrandsPage() {
  return (
    <main>
      <LightPageHero
        eyebrow="Manufacturer portfolio"
        title="Product ranges from ARI Armaturen and Rotex."
        description="Browse manufacturer products represented in our catalogue. Product availability, documentation, warranty and commercial arrangements are confirmed for each enquiry."
        image={withPublicBasePath("/images/products/actuated-control-valves.jpg")}
        imageAlt="Industrial valve and actuator assembly"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Manufacturers" }]}
      />

      <section className="page-gutter py-12 sm:py-16">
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

          <div className="grid gap-5 lg:grid-cols-2">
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
                  className="flex flex-col border border-steel-200 bg-white p-6 sm:p-8"
                >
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
