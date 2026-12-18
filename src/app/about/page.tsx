import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { companyMilestones, companyValues, homeContent } from "@/data/home";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Quantum India Engineering and its steam engineering and process automation solutions.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Quantum India Engineering"
        title="A practical partner for critical systems."
        description="We bring product knowledge and engineering support together to help industrial teams make confident choices."
        image={homeContent.heroImage}
        imageAlt="Industrial process facility"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2 className="section-title mt-4 text-navy-950">
              Understand the process. Support the people behind it.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel-700 sm:text-base">
              Quantum India Engineering helps engineers, operators and project
              teams source equipment that fits the realities of their process.
              Our work spans steam engineering, industrial valves,
              instrumentation and process automation.
            </p>
            <p className="mt-4 text-sm leading-7 text-steel-700 sm:text-base">
              We believe good supply is about more than delivering a component.
              It means listening carefully, sharing useful expertise and
              staying accountable from the first conversation through the
              project.
            </p>
            <Link href="/contact" className="button-primary mt-6">
              Talk with our team <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="relative min-h-[300px] overflow-hidden bg-steel-100 sm:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=85"
              alt="Engineers reviewing an industrial project"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12 sm:py-16">
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-5 md:grid-cols-2 md:gap-8">
          <article className="border border-steel-200 bg-white p-6 sm:p-8">
            <span className="eyebrow">Mission</span>
            <h2 className="mt-4 text-xl font-bold text-navy-950">
              Useful engineering, dependable service.
            </h2>
            <p className="mt-3 text-sm leading-7 text-steel-700">
              Help customers make sound engineering choices with quality
              products and responsive support.
            </p>
          </article>
          <article className="border border-steel-200 bg-white p-6 sm:p-8">
            <span className="eyebrow">Vision</span>
            <h2 className="mt-4 text-xl font-bold text-navy-950">
              A trusted partner for industrial operations.
            </h2>
            <p className="mt-3 text-sm leading-7 text-steel-700">
              Support safer, more efficient systems through long-term customer
              partnerships and practical expertise.
            </p>
          </article>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <span className="eyebrow">Our process</span>
          <h2 className="section-title mt-4 text-navy-950">
            Support that follows the project.
          </h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companyMilestones.map((milestone) => (
              <li key={milestone.year} className="border-t-2 border-navy-950 pt-4">
                <p className="text-sm font-bold text-orange-600">{milestone.year}</p>
                <h3 className="mt-2 font-bold text-navy-950">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-14 sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <span className="eyebrow">What guides us</span>
          <h2 className="section-title mt-4 text-navy-950">
            Values that shape every recommendation.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {companyValues.map((value) => (
              <article key={value.title} className="border border-steel-200 bg-white p-5">
                <h3 className="font-bold text-navy-950">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
