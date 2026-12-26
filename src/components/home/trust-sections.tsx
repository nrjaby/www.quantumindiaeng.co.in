import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Cog,
  Factory,
  Gauge,
  Headset,
  Ruler,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/pages";
import {
  getProductBrandHref,
  productBrands,
  products,
} from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

const advantages = [
  {
    icon: ClipboardCheck,
    title: "Product selection assistance",
    description:
      "Review listed product options against the stated duty and technical requirements.",
  },
  {
    icon: Factory,
    title: "Industrial application understanding",
    description:
      "Start with process conditions, operating goals and project constraints.",
  },
  {
    icon: Cog,
    title: "Technical coordination",
    description:
      "Align product specifications, documentation and supply details.",
  },
  {
    icon: Headset,
    title: "Customer-focused enquiry support",
    description:
      "Clarify requirements and coordinate practical next steps with our team.",
  },
];

const serviceIcons = [Activity, Gauge, Ruler, Cog, ClipboardCheck, Headset];

export function AdvantageSection() {
  return (
    <section
      id="advantages"
      className="scroll-mt-[72px] bg-paper py-16 sm:py-[88px]"
    >
      <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
        <div className="max-w-lg">
          <span className="eyebrow">Why Quantum</span>
          <h2 className="section-title mt-4 text-navy-950">
            Practical support from selection through coordination.
          </h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            Share the application and product requirements. Our team can help
            review catalogue options and coordinate technical follow-up.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            About Quantum India Engineering
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {advantages.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="border border-steel-200 bg-white p-5 sm:p-6"
            >
              <Icon
                size={22}
                className="text-orange-600"
                aria-hidden="true"
              />
              <h3 className="mt-5 text-base font-bold text-navy-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-[72px] bg-white py-16 sm:py-[88px]"
    >
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Engineering services</span>
            <h2 className="section-title mt-4 text-navy-950">
              Technical services shaped around the application.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">
              Explore existing services for product selection, system reviews
              and project coordination.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            View all services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group min-h-[220px] border border-steel-200 bg-white p-5 transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-600">
                    {service.number}
                  </span>
                  <Icon
                    size={21}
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
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-navy-950 group-hover:text-orange-600">
                  Learn more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
          <article className="flex flex-col border border-dashed border-steel-300 bg-white p-6 sm:p-8">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-orange-600">
              Distributor certificate
            </p>
            <div className="mt-5 flex min-h-[220px] items-center justify-center border border-steel-200 bg-paper px-6 text-center">
              <div>
                <p className="text-lg font-bold text-navy-950">Certificate to be provided</p>
                <p className="mt-2 text-sm leading-6 text-steel-500">
                  Approved ARI Armaturen distributor certificate placeholder.
                </p>
              </div>
            </div>
            <p className="mt-5 text-xs leading-5 text-steel-500">
              No certificate or authorization claim is displayed until the client supplies approved documentation.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function PartnerSection() {
  return (
    <section id="partners" className="scroll-mt-[72px] bg-paper py-16 sm:py-20">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow">Manufacturer portfolio</span>
            <h2 className="section-title mt-4 text-navy-950">
              Product ranges listed in our catalogue.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Manufacturer names identify products listed in the Quantum India
              Engineering catalogue. Confirm current availability and
              commercial terms for each enquiry.
            </p>
          </div>
          <Link
            href="/brands"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            Manufacturer details <ArrowRight size={16} aria-hidden="true" />
          </Link>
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
              "Catalogue listings include steam traps, control and isolation valves, pressure regulation, safety products and strainers.";

            return (
              <article
                key={brand}
                className="flex flex-col border border-steel-200 bg-white p-6 sm:p-8"
              >
                <div className="mb-6 flex h-20 items-center border-b border-steel-100 pb-5">
                  <Image
                    src={withPublicBasePath("/partners/ari-logo.svg")}
                    alt="ARI Armaturen"
                    width={220}
                    height={70}
                    sizes="220px"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-orange-600">
                  {brandProducts.length} listed products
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
                <Link
                  href={getProductBrandHref(brand)}
                  className="mt-6 inline-flex items-center gap-2 border-t border-steel-100 pt-5 text-sm font-bold text-navy-950 hover:text-orange-600"
                >
                  Explore {brand} products <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-xs leading-5 text-steel-500">
          Brand references do not imply a specific authorization or
          distributorship. Confirm current supply and warranty terms for each
          enquiry.
        </p>
      </div>
    </section>
  );
}
