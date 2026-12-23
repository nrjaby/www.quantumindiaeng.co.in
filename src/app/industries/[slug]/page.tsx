import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getIndustryBySlug, industries } from "@/data/industries";
import { getProductCategoryHref } from "@/data/products";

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

  return (
    <main>
      <div className="page-gutter mx-auto max-w-[1440px] pt-7">
        <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-orange-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/industries" className="hover:text-orange-600">
                Industries
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy-950">
              {industry.name}
            </li>
          </ol>
        </nav>
      </div>

      <section className="page-gutter mx-auto grid max-w-[1440px] gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-12">
        <div className="relative min-h-[300px] overflow-hidden bg-steel-100 sm:min-h-[450px]">
          <Image
            src={industry.image}
            alt={industry.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
        <div>
          <span className="eyebrow">Industry solutions</span>
          <h1 className="section-title mt-4 text-navy-950">{industry.name}</h1>
          <p className="mt-5 text-base leading-7 text-steel-700">
            {industry.description}
          </p>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            Quantum India Engineering helps teams review process conditions,
            equipment duty and material requirements before deciding on a
            product configuration. Selection remains subject to project
            specifications and engineering review.
          </p>
          <Link href="/contact#enquiry" className="button-primary mt-6">
            Discuss your application <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-paper">
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 py-12 sm:py-16 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-xl font-bold text-navy-950">Common applications</h2>
            <ul className="mt-5 space-y-3">
              {industry.applications.map((application) => (
                <li key={application} className="flex gap-3 text-sm text-steel-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  {application}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy-950">Relevant equipment</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {industry.solutions.map((solution) => (
                <Link
                  key={solution}
                  href={getProductCategoryHref(solution)}
                  className="rounded-full border border-steel-200 bg-white px-4 py-2 text-xs font-semibold text-navy-950 hover:border-navy-950"
                >
                  {solution}
                </Link>
              ))}
            </div>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              Browse products <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
