import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  Cog,
  FileText,
  Gauge,
} from "lucide-react";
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
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-navy-950">Services</li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">Engineering services</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Practical guidance for product enquiries.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Support for product selection, application requirements, technical
              coordination, product supply and available documentation.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Service capabilities</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950">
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
                  className="scroll-mt-24 min-h-[230px] rounded-lg border border-steel-200 bg-white p-6 transition-colors hover:border-navy-950/25 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-orange-600">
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
          <div className="grid gap-8 rounded-lg border border-steel-200 bg-white p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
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
