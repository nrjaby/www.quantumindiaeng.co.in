import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCatalogue } from "@/components/products/product-catalogue";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Search and filter Quantum India Engineering catalogue products by brand, category and product specifications.",
};

export default function ProductsPage() {
  return (
    <main id="top">
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src={withPublicBasePath("/images/site/boiler-house.jpg")}
          alt="Industrial boiler house and steam-system equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,43,64,.96),rgba(20,43,64,.78)_58%,rgba(20,43,64,.48))]" />
        <div className="page-gutter relative mx-auto max-w-[1440px] py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs font-medium text-white/70">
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
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <span className="eyebrow text-orange-300">Product catalogue</span>
              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-tight tracking-[-0.045em] text-white">
                Find the right product for your process.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Search listed product names, compare catalogue specifications
                and send an enquiry about your application.
              </p>
            </div>
            <Link
              href="/contact#enquiry"
              className="button-primary shrink-0"
            >
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ProductCatalogue />
    </main>
  );
}
