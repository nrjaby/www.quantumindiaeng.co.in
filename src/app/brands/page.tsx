import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { homeContent } from "@/data/home";

export const metadata: Metadata = {
  title: "Brands & Partners",
  description:
    "Explore the manufacturing partners in the Quantum India Engineering portfolio.",
};

const partnerDetails = [
  {
    name: homeContent.partners[0],
    focus: "Industrial valves",
    description:
      "Product options for isolation, regulation and pressure protection across process utilities.",
  },
  {
    name: homeContent.partners[1],
    focus: "Automation and controls",
    description:
      "Control and actuator options supported by application-focused selection assistance.",
  },
  {
    name: homeContent.partners[2],
    focus: "Steam systems",
    description:
      "Equipment for condensate handling and efficient operation of steam services.",
  },
];

export default function BrandsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Brands and partners"
        title="Strong partnerships. Dependable products."
        description="Our sample partner portfolio brings together equipment options for flow control, steam systems and automation."
        image="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial valve and process equipment"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]}
      />

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Manufacturing network</span>
            <h2 className="section-title mt-4 text-navy-950">
              Selected around application needs.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Brand names shown here are sample portfolio content. Confirm
              availability and manufacturer authorization directly with
              Quantum India Engineering before specifying or purchasing equipment.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {partnerDetails.map((partner) => (
              <article
                key={partner.name}
                className="flex min-h-[245px] flex-col border border-steel-200 bg-white p-5 sm:p-6"
              >
                <div className="flex items-center justify-between border-b border-steel-100 pb-4">
                  <span className="text-sm font-extrabold tracking-[0.12em] text-navy-950">
                    {partner.name}
                  </span>
                  <BadgeCheck size={18} className="text-orange-600" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-orange-600">
                  {partner.focus}
                </p>
                <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                  {partner.description}
                </p>
                <Link
                  href="/products"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-navy-950 hover:text-orange-600"
                >
                  Browse products <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t border-steel-200 pt-7">
            <h2 className="text-lg font-bold text-navy-950">
              Other sample portfolio names
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {homeContent.partners.slice(3).map((partner) => (
                <span
                  key={partner}
                  className="border border-steel-200 px-4 py-3 text-xs font-bold tracking-[0.1em] text-steel-700"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
