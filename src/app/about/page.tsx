import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LightPageHero } from "@/components/common/page-hero";
import { companyDetails } from "@/data/company";
import { homeContent } from "@/data/home";
import { services } from "@/data/pages";
import {
  getProductBrandHref,
  getProductCategoryHref,
  products,
} from "@/data/products";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Quantum India Engineering's steam engineering, flow control and process automation product support.",
};

const productCategories = Array.from(
  new Set(products.map((product) => product.category)),
).sort();
const productBrands = Array.from(new Set(products.map((product) => product.brand)));

export default function AboutPage() {
  return (
    <main>
      <LightPageHero
        eyebrow="About Quantum India Engineering"
        title="Engineering support for flow control and steam systems."
        description="Quantum India Engineering specializes in Steam Engineering & Process Automation, with product listings across industrial valves, steam-system equipment, positioners and related process products."
        image={homeContent.heroImage}
        imageAlt="Industrial process facility"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="section-title mt-4 text-navy-950">
              Product knowledge, applied to the process.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel-700 sm:text-base">
              We help industrial teams explore equipment options and discuss
              product requirements in the context of their operating
              conditions. Support is focused on selection assistance,
              application guidance, technical coordination, product supply
              enquiries and available documentation.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              View services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="border border-steel-200 bg-paper p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow">Product portfolio</span>
                <h2 className="mt-3 text-xl font-bold text-navy-950">
                  Current catalogue categories
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600"
              >
                Browse products <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {productCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={getProductCategoryHref(category)}
                    className="inline-flex min-h-10 items-center border border-steel-200 bg-white px-3 text-xs font-semibold text-navy-950 transition-colors hover:border-orange-500"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="max-w-2xl">
            <span className="eyebrow">Engineering capabilities</span>
            <h2 className="section-title mt-4 text-navy-950">
              Practical support for product decisions.
            </h2>
          </div>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group flex h-full min-h-[112px] flex-col justify-between border border-steel-200 bg-white p-5 transition-colors hover:border-orange-400"
                >
                  <span className="text-sm font-bold text-navy-950">
                    {service.title}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-steel-500 group-hover:text-orange-600">
                    Learn more <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-2xl">
            <span className="eyebrow">Manufacturer portfolio</span>
            <h2 className="section-title mt-4 text-navy-950">
              Brands listed in the current catalogue.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              The product listings on this site include the manufacturers
              shown below. Confirm the exact model, supply status and
              supporting documents for each enquiry.
            </p>
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {productBrands.map((brand) => {
              const listedProducts = products.filter(
                (product) => product.brand === brand,
              );

              return (
                <li key={brand}>
                  <Link
                    href={getProductBrandHref(brand)}
                    className="flex h-full items-center justify-between gap-4 border border-steel-200 bg-white p-5 transition-colors hover:border-orange-400 sm:p-6"
                  >
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.1em] text-orange-600">
                        Manufacturer
                      </span>
                      <span className="mt-2 block text-xl font-bold text-navy-950">
                        {brand}
                      </span>
                      <span className="mt-1 block text-xs text-steel-500">
                        {listedProducts.length} listed catalogue products
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      className="shrink-0 text-navy-950"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs leading-5 text-steel-500">
            Brand references identify product listings only and do not imply
            a specific authorization or distributorship.
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-6 border border-steel-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-3 text-2xl font-bold text-navy-950">
                Discuss a product or application requirement.
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Contact {companyDetails.name} to share your process details and
                enquiry.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-navy-950 sm:flex-row sm:gap-5">
                <a
                  href={`tel:${companyDetails.phone.replace(/\s/g, "")}`}
                  className="hover:text-orange-600"
                >
                  {companyDetails.phone}
                </a>
                <a
                  href={`mailto:${companyDetails.email}`}
                  className="hover:text-orange-600"
                >
                  {companyDetails.email}
                </a>
              </div>
            </div>
            <Link href="/contact#enquiry" className="button-primary shrink-0">
              Make an enquiry <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
