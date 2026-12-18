import type { Metadata } from "next";
import Link from "next/link";
import { ProductCatalogue } from "@/components/products/product-catalogue";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Quantum India Engineering valves and process components by category and brand.",
};

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
    brand?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const filters = await searchParams;

  return (
    <main>
      <section className="bg-[#071b3a] text-white">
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
            Find equipment by product family or manufacturer. Our sample
            catalogue is organized around common industrial applications.
          </p>
        </div>
      </section>

      <ProductCatalogue
        initialCategory={filters.category}
        initialBrand={filters.brand}
      />
    </main>
  );
}
