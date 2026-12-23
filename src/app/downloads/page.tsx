import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ChevronDown,
  FileText,
} from "lucide-react";
import { LightPageHero } from "@/components/common/page-hero";
import { downloadResources } from "@/data/pages";
import { productBrands, products, type Product } from "@/data/products";

function getDocumentationEnquiryHref(product: Product) {
  const modelNumber =
    product.specifications.find((specification) =>
      /^model(?: number| no\.?)?$/i.test(specification.label),
    )?.value ?? product.name;

  return `/contact?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}&model=${encodeURIComponent(modelNumber)}#enquiry`;
}

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Download general product and application references or request documentation for a listed product.",
};

export default function DownloadsPage() {
  return (
    <main>
      <LightPageHero
        eyebrow="Downloads and resources"
        title="Resources for product and application enquiries."
        description="Download general Quantum India Engineering references or find a catalogue product to request manufacturer documentation."
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial instruments and technical documentation"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Downloads" }]}
      />

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Resource library</span>
            <h2 className="section-title mt-4 text-navy-950">
              General product and application references.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              These original text resources help prepare product and
              application discussions. They are not manufacturer datasheets
              or substitutes for project specifications.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {downloadResources.map((resource) => (
              <li key={resource.file}>
                <article className="flex h-full min-h-[240px] flex-col border border-steel-200 bg-white p-5 sm:p-6">
                  <FileText
                    size={22}
                    className="text-orange-600"
                    aria-hidden="true"
                  />
                  <p className="mt-5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel-500">
                    {resource.type} · Text file
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-navy-950">
                    {resource.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                    {resource.description}
                  </p>
                  <a
                    href={resource.file}
                    download
                    className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-steel-100 pt-4 text-xs font-bold text-navy-950 hover:text-orange-600"
                  >
                    Download text reference
                    <ArrowDownToLine size={15} aria-hidden="true" />
                  </a>
                </article>
              </li>
            ))}
          </ul>

          <section
            id="manufacturer-documents"
            className="mt-14 scroll-mt-24 border-t border-steel-200 pt-10"
          >
            <div className="mb-7 max-w-3xl">
              <span className="eyebrow">By manufacturer and product</span>
              <h2 className="section-title mt-4 text-navy-950">
                Manufacturer documentation
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                No product-specific manufacturer datasheets are published in
                this resource library. Expand a brand to find its listed
                products, view catalogue details or send a documentation
                enquiry.
              </p>
            </div>

            <div className="space-y-4">
              {productBrands.map((brand) => {
                const brandProducts = products.filter(
                  (product) => product.brand === brand,
                );

                return (
                  <details
                    key={brand}
                    className="group border border-steel-200 bg-white"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:px-6">
                      <span>
                        <span className="block text-lg font-bold text-navy-950">
                          {brand}
                        </span>
                        <span className="mt-1 block text-xs text-steel-500">
                          {brandProducts.length} listed products · documentation
                          enquiries
                        </span>
                      </span>
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-navy-950 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="divide-y divide-steel-100 border-t border-steel-200">
                      {brandProducts.map((product) => (
                        <li
                          key={product.slug}
                          className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                        >
                          <div>
                            <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-steel-500">
                              {product.category}
                            </p>
                            <Link
                              href={`/products/${product.slug}`}
                              className="mt-1 inline-block text-sm font-semibold text-navy-950 hover:text-orange-600"
                            >
                              {product.name}
                            </Link>
                          </div>
                          <Link
                            href={getDocumentationEnquiryHref(product)}
                            aria-label={`Documentation enquiry for ${product.name}`}
                            className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-navy-950 hover:text-orange-600"
                          >
                            Documentation enquiry
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
