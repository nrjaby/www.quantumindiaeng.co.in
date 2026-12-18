import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, FileText } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { downloadResources } from "@/data/pages";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Download Quantum India Engineering product and application reference documents.",
};

export default function DownloadsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Downloads and resources"
        title="Technical references for your next decision."
        description="Use these original sample documents to prepare product and application discussions."
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85"
        imageAlt="Industrial instruments and technical documentation"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Downloads" }]}
      />

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Resource library</span>
            <h2 className="section-title mt-4 text-navy-950">
              Product and application information.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              These downloadable text references are original starter materials,
              not manufacturer datasheets. Request authorized manufacturer
              documentation for a specific product before making a selection.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {downloadResources.map((resource) => (
              <article
                key={resource.file}
                className="flex min-h-[260px] flex-col border border-steel-200 bg-white p-5 sm:p-6"
              >
                <FileText size={22} className="text-orange-600" aria-hidden="true" />
                <p className="mt-5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel-500">
                  {resource.type}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy-950">
                  {resource.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                  {resource.description}
                </p>
                <a
                  href={resource.file}
                  download
                  className="mt-5 inline-flex items-center gap-2 border-t border-steel-100 pt-4 text-xs font-bold text-navy-950 hover:text-orange-600"
                >
                  Download text reference
                  <ArrowDownToLine size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div
            id="request"
            className="mt-10 flex flex-col justify-between gap-5 border-t border-steel-200 pt-7 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="text-lg font-bold text-navy-950">
                Need a manufacturer datasheet?
              </h2>
              <p className="mt-2 text-sm text-steel-700">
                Request current documentation for a specific product.
              </p>
            </div>
            <Link href="/contact#enquiry" className="button-primary shrink-0">
              Request documentation <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
