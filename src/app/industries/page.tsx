import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore the industries and applications represented in Quantum India Engineering's current product catalogue.",
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-navy-950">Industries</li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">Industries</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Product support for process and utility applications.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Explore the industry areas represented in our product catalogue.
              Selection depends on the operating conditions and project requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-7 max-w-2xl">
            <span className="eyebrow">Industry applications</span>
            <h2 className="section-title mt-4 text-navy-950">
              Start with the application.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              These six sectors and their process applications come from the
              existing industry data. Follow a sector to see its listed
              applications, relevant catalogue products and available support.
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-steel-200 bg-white transition-all hover:-translate-y-0.5 hover:border-navy-950/25 hover:shadow-md"
                >
                  <div className="relative aspect-[1.6] overflow-hidden bg-paper">
                    <Image
                      src={industry.image}
                      alt={`${industry.name} industry`}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-navy-950">
                      {industry.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                      {industry.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-navy-950 group-hover:text-orange-600">
                      Explore applications{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-5 rounded-lg border border-steel-200 bg-gradient-to-r from-navy-950/[0.06] to-navy-950/[0.02] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Application enquiry</span>
              <h2 className="mt-3 text-2xl font-bold text-navy-950">
                Have a process requirement to discuss?
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Share the service conditions and equipment details with our
                team.
              </p>
            </div>
            <Link href="/contact#enquiry" className="button-primary shrink-0">
              Contact our team <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
