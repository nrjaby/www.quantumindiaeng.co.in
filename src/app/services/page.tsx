import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Cog,
  FileText,
  Gauge,
} from "lucide-react";
import { LightPageHero } from "@/components/common/page-hero";
import { homeContent } from "@/data/home";
import { services } from "@/data/pages";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product selection assistance, application guidance, technical coordination, product supply and documentation support.",
};

const serviceIcons = [Gauge, Activity, Cog, ArrowRight, FileText];

export default function ServicesPage() {
  return (
    <main>
      <LightPageHero
        eyebrow="Engineering services"
        title="Practical guidance for product enquiries."
        description="Our support focuses on product selection, industrial application requirements, technical coordination, product supply and available documentation."
        image={homeContent.expertiseImage}
        imageAlt="Industrial equipment in a process environment"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-7 max-w-2xl">
            <span className="eyebrow">Service capabilities</span>
            <h2 className="section-title mt-4 text-navy-950">
              Support shaped around the information you provide.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Recommendations and supply details depend on the application,
              product specification and enquiry.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <li
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 min-h-[210px] border border-steel-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-orange-600">
                      {service.number}
                    </span>
                    <Icon
                      size={20}
                      className="text-navy-950"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-navy-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-steel-700">
                    {service.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="grid gap-8 border border-steel-200 bg-white p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <div>
              <span className="eyebrow">Getting started</span>
              <h2 className="section-title mt-4 text-navy-950">
                Bring the operating context.
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                Sharing the available process and equipment details helps
                focus the product discussion.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                "Describe the application and operating conditions.",
                "Share the product or technical requirements.",
                "Discuss relevant catalogue options and next steps.",
              ].map((step, index) => (
                <li
                  key={step}
                  className="border-t border-steel-200 pt-4 text-sm leading-6 text-steel-700"
                >
                  <span className="mb-2 block text-xs font-bold text-orange-600">
                    0{index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <Link href="/contact#enquiry" className="button-primary mt-7">
            Discuss a requirement <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
