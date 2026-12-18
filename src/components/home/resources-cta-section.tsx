import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/common/contact-form";
import { companyDetails } from "@/data/company";
import { homeContent } from "@/data/home";

export function ResourcesCtaSection() {
  return (
    <>
      <section id="resources" className="scroll-mt-[62px] bg-[#f8fafc] py-16 sm:py-[88px]">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">From the field</span>
              <h2 className="section-title mt-4 text-navy-950">
                Ideas for better-performing systems.
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              All articles <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {homeContent.articles.map((article) => (
              <article
                key={article.title}
                className="overflow-hidden border border-steel-200 bg-white"
              >
                <Link
                  href={article.href}
                  className="relative block aspect-[1.65] overflow-hidden bg-steel-100"
                >
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-orange-600">
                    {article.category} <span className="px-1 text-steel-300">/</span>{" "}
                    <time>{article.date}</time>
                  </p>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy-950">
                    <Link href={article.href} className="hover:text-orange-600">
                      {article.title}
                    </Link>
                  </h3>
                  <Link
                    href={article.href}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-navy-950 hover:text-orange-600"
                  >
                    Read article <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-[62px] bg-white py-16 sm:py-[88px]"
      >
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">Contact Quantum India Engineering</span>
            <h2 className="section-title mt-4 text-navy-950">
              Start with a conversation.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-steel-700">
              Tell us about your product, application or operating conditions.
              Our team will help identify the next step.
            </p>
            <div className="mt-7 border-t border-steel-200 pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                {companyDetails.name}
              </p>
              <p className="mt-2 text-sm font-semibold text-navy-950">
                Ghaziabad, Uttar Pradesh, India
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
              >
                Contact details <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div id="enquiry" className="border border-steel-200 bg-[#f8fafc] p-5 sm:p-8">
            <h3 className="text-xl font-bold text-navy-950">Request a quote</h3>
            <p className="mt-2 text-sm text-steel-700">
              Required fields are marked with an asterisk.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
