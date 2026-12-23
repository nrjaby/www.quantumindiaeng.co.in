import type { Metadata } from "next";
import Link from "next/link";
import { ProductCatalogue } from "@/components/products/product-catalogue";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Quantum India Engineering valve and process component categories.",
};

export default function ProductsPage() {
  return (
    <main id="top">
      <section className="bg-navy-950 text-white">
        <div className="page-gutter mx-auto flex min-h-[300px] max-w-[1440px] flex-col justify-center py-14 sm:min-h-[379px]">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs font-medium text-white/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Products
              </li>
            </ol>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-300">
            Quantum India Engineering product range
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl">
            Industrial valves and process components
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Explore product families for common industrial applications. Share
            your operating requirements to confirm current availability and
            technical details.
          </p>
        </div>
      </section>

      <ProductCatalogue />
    </main>
  );
}
