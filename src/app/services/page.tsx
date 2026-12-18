import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Cog,
  Gauge,
  Headset,
  Ruler,
} from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { services } from "@/data/pages";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Application reviews, product selection and project support for industrial flow systems.",
};

const serviceIcons = [Activity, Gauge, Ruler, Cog, ClipboardCheck, Headset];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Engineering services"
        title="Practical support from review to operation."
        description="Use engineering guidance to assess system performance, select equipment and coordinate project requirements."
        image="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial process facility"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Service capabilities</span>
            <h2 className="section-title mt-4 text-navy-950">
              Focused on reliable process operation.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Services are scoped around each application. Final recommendations
              depend on site information and engineering review.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 min-h-[230px] border border-steel-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-orange-600">
                      {service.number}
                    </span>
                    <Icon size={20} className="text-navy-950" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-navy-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-steel-700">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <span className="eyebrow">How we work</span>
          <h2 className="section-title mt-4 text-navy-950">A clear, practical process.</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Understand the application and operating conditions",
              "Review options against specifications and constraints",
              "Coordinate product documentation and supply",
              "Support follow-up questions during operation",
            ].map((step, index) => (
              <li key={step} className="flex gap-4 border-t border-steel-300 pt-4">
                <span className="text-sm font-bold text-orange-600">0{index + 1}</span>
                <p className="text-sm leading-6 text-steel-700">{step}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact#enquiry" className="button-primary mt-8">
            Discuss a service requirement <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
