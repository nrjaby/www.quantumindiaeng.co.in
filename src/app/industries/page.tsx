import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore Quantum India Engineering support for process, utility and infrastructure industries.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries"
        title="Flow solutions for complex operating environments."
        description="Explore application-focused product support for industries with demanding process and utility requirements."
        image="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial process facility"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Industry applications</span>
            <h2 className="section-title mt-4 text-navy-950">
              Understand the process before choosing the product.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group overflow-hidden border border-steel-200 bg-white"
              >
                <div className="relative aspect-[1.65] overflow-hidden bg-steel-100">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy-950">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-steel-700">
                    {industry.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-navy-950">
                    View industry solutions <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
