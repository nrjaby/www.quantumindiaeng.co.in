import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/common/contact-form";
import { companyDetails } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Quantum India Engineering about steam engineering and process automation.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-navy-950 text-white">
        <div className="page-gutter mx-auto max-w-[1440px] py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/65">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Contact</li>
            </ol>
          </nav>
          <span className="eyebrow text-orange-300">Contact Quantum India Engineering</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.045em]">
            Tell us about your application.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Share product, process or project details and our team can help
            identify a practical next step.
          </p>
        </div>
      </section>

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title mt-4 text-navy-950">
              Start with the operating conditions.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              The more information you can share about the medium, size,
              pressure, temperature and duty, the more useful the initial
              discussion can be.
            </p>
            <div className="mt-7 border-t border-steel-200 pt-5">
              <h3 className="text-sm font-bold text-navy-950">
                {companyDetails.name}
              </h3>
              <p className="mt-1 text-xs leading-5 text-steel-500">
                {companyDetails.specialization}
              </p>
              <address className="mt-4 space-y-2 text-xs leading-5 text-steel-700 not-italic">
                <p>{companyDetails.address}</p>
                <p>
                  Mob:{" "}
                  <a href="tel:+917388807828" className="hover:text-orange-600">
                    {companyDetails.phone}
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${companyDetails.email}`}
                    className="break-all hover:text-orange-600"
                  >
                    {companyDetails.email}
                  </a>
                </p>
              </address>
              <p className="mt-4 text-xs leading-5 text-steel-500">
                Get in touch to discuss product selection and application
                requirements.
              </p>
              <Link
                href="/downloads"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
              >
                Browse resources <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div id="enquiry" className="border border-steel-200 bg-[#f8fafc] p-5 sm:p-8">
            <h2 className="text-xl font-bold text-navy-950">Request a quote</h2>
            <p className="mt-2 text-sm text-steel-700">
              Required fields are marked with an asterisk.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
