import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { LightPageHero } from "@/components/common/page-hero";
import { getIndustryBySlug, industries } from "@/data/industries";
import { homeContent } from "@/data/home";
import { services } from "@/data/pages";
import { products } from "@/data/products";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  return {
    title: industry?.name ?? "Industry",
    description: industry?.description,
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relevantProducts = products.filter((product) =>
    product.industries.some(
      (name) => name.toLowerCase() === industry.name.toLowerCase(),
    ),
  );
  const enquiryHref = `/contact?product=${encodeURIComponent(industry.name)}#enquiry`;

  return (
    <main>
      <LightPageHero
        eyebrow="Industry applications"
        title={industry.name}
        description={industry.description}
        image={industry.image}
        imageAlt={`${industry.name} industry`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <span className="eyebrow">Process applications</span>
            <h2 className="section-title mt-4 text-navy-950">
              Applications listed for this industry.
            </h2>
            <ul className="mt-6 divide-y divide-steel-200 border-y border-steel-200 bg-white">
              {industry.applications.map((application) => (
                <li
                  key={application}
                  className="flex items-start gap-3 px-4 py-3 text-sm leading-6 text-steel-700"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  {application}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-steel-500">
              Applications are drawn from the existing industry data; confirm
              equipment suitability against the project requirements.
            </p>
          </div>

          <div>
            <span className="eyebrow">Engineering support</span>
            <h2 className="section-title mt-4 text-navy-950">
              Support available for product enquiries.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Quantum India Engineering can discuss product selection,
              application requirements, technical coordination, product
              supply and available documentation.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex min-h-10 items-center border border-steel-200 bg-white px-3 text-xs font-semibold text-navy-950 transition-colors hover:border-orange-500"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Product catalogue</span>
              <h2 className="section-title mt-4 text-navy-950">
                Products listed for {industry.name}.
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                These product records include this industry in their existing
                catalogue application data.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              Browse all products <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {relevantProducts.length > 0 ? (
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relevantProducts.slice(0, 3).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group flex h-full flex-col border border-steel-200 bg-white p-5 transition-colors hover:border-orange-400"
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.1em] text-orange-600">
                      {product.brand} · {product.category}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-navy-950">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                      {product.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-navy-950 group-hover:text-orange-600">
                      View product <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 border border-steel-200 bg-paper p-5 text-sm text-steel-700">
              No catalogue products are currently tagged for this industry.
              Contact our team to discuss your application.
            </p>
          )}
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-5 border border-steel-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Enquiry</span>
              <h2 className="mt-3 text-2xl font-bold text-navy-950">
                Discuss your {industry.name.toLowerCase()} application.
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Share the operating conditions and product requirements with
                our team.
              </p>
            </div>
            <Link href={enquiryHref} className="button-primary shrink-0">
              Request an enquiry <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
