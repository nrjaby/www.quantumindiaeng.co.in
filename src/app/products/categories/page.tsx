import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { ProductCategoryGrid } from "@/components/products/product-grids";
import { homeContent } from "@/data/home";

export const metadata: Metadata = {
  title: "Product Categories",
  description:
    "Browse Quantum India Engineering product categories including valves, pumps, and instrumentation.",
};

export default function ProductCategoriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Product categories"
        title="Find the right flow solution."
        description="Start with the equipment family that fits your system. Our team can help refine the selection to your process conditions."
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial instrumentation and process equipment"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Product Categories" },
        ]}
      />

      <section className="page-gutter py-20 sm:py-28">
        <div className="mb-10 max-w-2xl">
          <span className="eyebrow">Explore the range</span>
          <h2 className="section-title mt-4 text-navy-900">
            Three core areas. One connected approach.
          </h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            Product recommendations are made with operating conditions,
            materials, and service requirements in mind.
          </p>
        </div>
        <ProductCategoryGrid categories={homeContent.categories} />
      </section>

      <section className="bg-paper py-16">
        <div className="page-gutter flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              Not sure where to start?
            </h2>
            <p className="mt-2 text-sm text-steel-700">
              Tell us about your system and we&apos;ll help narrow the options.
            </p>
          </div>
          <Link href="/contact" className="button-primary shrink-0">
            Talk to an engineer <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
