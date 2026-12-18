import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";

export function IndustrySection() {
  return (
    <section
      id="industries"
      className="scroll-mt-[62px] bg-[#f8fafc] py-16 sm:py-[88px]"
    >
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Industries served</span>
            <h2 className="section-title mt-4 text-navy-950">
              Solutions shaped around your operating reality.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">
              Every sector has its own standards, constraints and priorities.
              Explore application-focused support for the industries we serve.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            View all industries <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeContent.industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group grid min-h-[180px] grid-cols-[112px_1fr] overflow-hidden border border-steel-200 bg-white sm:min-h-[190px] sm:grid-cols-[140px_1fr]"
            >
              <div className="relative min-h-full overflow-hidden bg-steel-100">
                <Image
                  src={industry.image}
                  alt=""
                  fill
                  sizes="140px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col p-4 sm:p-5">
                <h3 className="text-sm font-bold text-navy-950 sm:text-base">
                  {industry.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-steel-700">
                  {industry.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-navy-950">
                  View solutions <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
