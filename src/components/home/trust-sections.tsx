import { ArrowRight, BadgeCheck, Cog, Headset } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";
import { services } from "@/data/pages";
import {
  getProductBrandHref,
  productBrands,
  products,
} from "@/data/products";

const advantages = [
  {
    icon: BadgeCheck,
    title: "Application-first selection",
    description: "Start with the process conditions and operating requirements.",
  },
  {
    icon: Cog,
    title: "Engineering understanding",
    description: "Compare equipment options against the needs of the system.",
  },
  {
    icon: Headset,
    title: "Clear technical coordination",
    description: "Keep product questions, documentation and next steps aligned.",
  },
];

export function AdvantageSection() {
  return (
    <section id="advantages" className="scroll-mt-[72px] py-16 sm:py-[88px]">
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
    <section id="services" className="scroll-mt-[72px] bg-paper py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative min-h-[300px] overflow-hidden bg-steel-200 sm:min-h-[420px]">
            <Image
              src={homeContent.expertiseImage}
              alt="Engineering professional inspecting process equipment"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="eyebrow">Engineering expertise</span>
            <h2 className="section-title mt-4 text-navy-950">
              Technical support, shaped around the application.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700 sm:text-base">
              Share the process duty, operating conditions and project
              constraints. The next steps can then focus on the right questions
              for product selection and coordination.
            </p>
            <div className="mt-7 divide-y divide-steel-200 border-y border-steel-200">
              {services.slice(0, 4).map((service) => (
                <article key={service.title} className="flex gap-4 py-4">
                  <span className="mt-0.5 text-xs font-bold text-orange-600">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-950">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-steel-700">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <Link
              href="/services"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              Explore engineering services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnerSection() {
  return (
    <section id="partners" className="scroll-mt-[72px] bg-paper py-16 sm:py-20">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 max-w-3xl">
          <span className="eyebrow">Manufacturer portfolio</span>
          <h2 className="section-title mt-4 text-navy-950">
            Product ranges from established manufacturers.
          </h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            Browse the ARI Armaturen and Rotex products represented in this
            catalogue. Current availability, documentation and commercial
            arrangements are confirmed for each enquiry.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {productBrands.map((brand) => {
            const brandProducts = products.filter(
              (product) => product.brand === brand,
            );
            const categories = Array.from(
              new Set(brandProducts.map((product) => product.category)),
            );
            const description =
              brand === "ARI Armaturen"
                ? "Steam traps, control and isolation valves, pressure regulation, safety products and strainers."
                : "Electro-pneumatic and smart valve positioners for linear and rotary control.";

            return (
              <article
                key={brand}
                className="flex flex-col border border-steel-200 bg-white p-6 sm:p-8"
              >
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-orange-600">
                  {brandProducts.length} products in catalogue
                </p>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950">
                  {brand}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-steel-700">
                  {description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <span
                      key={category}
                      className="border border-steel-200 px-3 py-1.5 text-xs font-medium text-steel-700"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-4 border-t border-steel-100 pt-5">
                  <Link
                    href={getProductBrandHref(brand)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
                  >
                    Explore {brand} products <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/brands"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-steel-700 hover:text-orange-600"
                  >
                    Manufacturer details <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
