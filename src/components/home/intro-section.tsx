import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homeContent } from "@/data/home";

export function IntroSection() {
  return (
    <section id="about" className="scroll-mt-[72px] py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative min-h-[330px] overflow-hidden bg-steel-100 sm:min-h-[470px]">
            <Image
              src={homeContent.introImage}
              alt="Industrial engineers reviewing process equipment"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="eyebrow">Quantum India Engineering</span>
            <h2 className="section-title mt-4 text-navy-950">
              Steam engineering with a practical, process-first approach.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel-700 sm:text-base">
              Based in Ghaziabad, Quantum India Engineering focuses on steam
              engineering and process automation for industrial applications.
              We start by understanding the process, then help teams evaluate
              equipment options against their operating requirements.
            </p>
            <p className="mt-4 text-sm leading-7 text-steel-700 sm:text-base">
              Each enquiry is an opportunity to clarify the duty, documentation
              and support needed before a product decision is made.
            </p>

            <div className="mt-7 grid gap-4 border-y border-steel-200 py-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                  Specialization
                </h3>
                <p className="mt-2 text-sm font-semibold text-navy-950">
                  Steam engineering &amp; process automation
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                  Location
                </h3>
                <p className="mt-2 text-sm font-semibold text-navy-950">
                  Ghaziabad, Uttar Pradesh, India
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              About our company <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
