import { ArrowRight, BadgeCheck, Cog, Headset, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { companyStats, homeContent } from "@/data/home";
import { services } from "@/data/pages";

const advantages = [
  {
    icon: BadgeCheck,
    title: "Quality you can rely on",
    description: "Products selected to suit the duty and operating conditions.",
  },
  {
    icon: Cog,
    title: "Application know-how",
    description: "Guidance grounded in the realities of industrial systems.",
  },
  {
    icon: Headset,
    title: "Support beyond supply",
    description: "Responsive help through selection, coordination and operation.",
  },
];

export function AdvantageSection() {
  return (
    <section id="advantages" className="scroll-mt-[62px] py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="eyebrow">Why Quantum India Engineering</span>
          <h2 className="section-title mt-4 text-navy-950">
            Confidence in every connection.
          </h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            Good engineering is a partnership. Our team brings dependable
            products, technical understanding and clear follow-through to each
            project.
          </p>
        </div>
        <div className="divide-y divide-steel-200 border-y border-steel-200">
          {advantages.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="flex gap-4 py-5 sm:gap-6 sm:py-6">
              <span className="mt-1 text-xs font-bold text-orange-600">
                0{index + 1}
              </span>
              <Icon size={20} className="mt-0.5 shrink-0 text-navy-950" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-[62px] bg-[#f8fafc] py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Engineering services</span>
            <h2 className="section-title mt-4 text-navy-950">
              From the first audit to ongoing support.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Practical engineering services help improve system performance,
              support equipment selection and keep critical operations moving.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            View services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="min-h-[210px] border border-steel-200 bg-white p-5 sm:p-6"
            >
              <span className="text-xs font-bold text-orange-600">
                {service.number}
              </span>
              <h3 className="mt-4 text-base font-bold text-navy-950">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <ol className="mt-8 grid gap-3 border-t border-steel-200 pt-6 sm:grid-cols-4">
          {["Understand the application", "Review the options", "Coordinate supply", "Support operation"].map(
            (step, index) => (
              <li key={step} className="flex items-center gap-3 text-xs font-semibold text-steel-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-950 text-[0.65rem] font-bold text-white">
                  {index + 1}
                </span>
                {step}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}

export function PartnerSection() {
  return (
    <section id="partners" className="scroll-mt-[62px] py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Brands and partners</span>
            <h2 className="section-title mt-4 text-navy-950">
              Trusted names. Stronger solutions.
            </h2>
          </div>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            Meet our partners <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {homeContent.partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-[72px] items-center justify-center border border-steel-200 bg-white px-3 text-center text-sm font-extrabold tracking-[0.1em] text-navy-900 sm:min-h-[84px]"
            >
              {partner}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[0.68rem] text-steel-500">
          Sample partner names are shown for layout demonstration; replace with approved supplier information.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            {
              name: homeContent.partners[0],
              description:
                "Industrial valves and process components for isolation, control and pressure management.",
            },
            {
              name: homeContent.partners[1],
              description:
                "Automation and instrumentation options for dependable process control.",
            },
          ].map((partner) => (
            <article
              key={partner.name}
              className="flex gap-4 border-t border-steel-200 py-5"
            >
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-orange-600" />
              <div>
                <h3 className="text-sm font-bold text-navy-950">{partner.name}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {partner.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProofSection() {
  return (
    <>
      <section className="bg-[#f8fafc]">
        <div className="page-gutter mx-auto grid max-w-[1440px] grid-cols-2 gap-6 py-10 sm:grid-cols-4 sm:gap-8 sm:py-12">
          {companyStats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[0.65rem] font-bold uppercase leading-5 tracking-[0.1em] text-steel-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-gutter mx-auto max-w-[1440px] py-16 sm:py-[88px]">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:gap-14">
          <div>
            <span className="eyebrow">Customer experience</span>
            <h2 className="section-title mt-4 text-navy-950">
              Partnerships built on follow-through.
            </h2>
            <p className="mt-3 text-xs leading-5 text-steel-500">
              Illustrative testimonial copy; replace with customer-approved quotes before publication.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {homeContent.testimonials.map((testimonial) => (
              <figure
                key={testimonial.company}
                className="border border-steel-200 bg-white p-5 sm:p-6"
              >
                <blockquote className="text-sm leading-7 text-steel-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-steel-100 pt-4">
                  <p className="text-sm font-bold text-navy-950">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-xs text-steel-500">
                    {testimonial.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
