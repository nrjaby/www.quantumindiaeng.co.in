import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/common/contact-form";
import { companyDetails } from "@/data/company";

export function EnquiryCtaSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-[72px] bg-paper py-16 sm:py-[88px]"
    >
      <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:pt-3">
          <span className="eyebrow">Enquiry support</span>
          <h2 className="section-title mt-4 text-navy-950">
            Discuss your product or application.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-steel-700">
            Share the product, process conditions or project requirements you
            would like to review with Quantum India Engineering.
          </p>
          <Link href="#enquiry" className="button-primary mt-6">
            Request a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <address className="mt-8 space-y-4 border-t border-steel-200 pt-5 not-italic">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                {companyDetails.name}
              </p>
              <p className="mt-2 text-sm leading-6 text-navy-950">
                {companyDetails.address}
              </p>
            </div>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
              <a
                href={`tel:${companyDetails.phone.replace(/\s/g, "")}`}
                className="font-semibold text-navy-950 hover:text-orange-600"
              >
                {companyDetails.phone}
              </a>
              <a
                href={`mailto:${companyDetails.email}`}
                className="font-semibold text-navy-950 hover:text-orange-600"
              >
                {companyDetails.email}
              </a>
            </div>
          </address>
        </div>
        <div
          id="enquiry"
          className="scroll-mt-24 border border-steel-200 bg-white p-5 shadow-sm sm:p-8"
        >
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
  );
}
