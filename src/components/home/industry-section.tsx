import {
  ArrowRight,
  Droplets,
  Factory,
  FlaskConical,
  Utensils,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";

const industryIcons = [Factory, Zap, FlaskConical, Utensils, Factory, Droplets];

export function IndustrySection() {
  return (
    <section
      id="industries"
      className="scroll-mt-[72px] bg-paper py-16 sm:py-[88px]"
    >
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Industries served</span>
            <h2 className="section-title mt-4 text-navy-950">
              Equipment for different process environments.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">
              Explore the industry categories in our catalogue and review
              product requirements with our team.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
          >
            View all industries <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {homeContent.industries.map((industry, index) => {
            const Icon = industryIcons[index];

            return (
              <Link
                key={industry.title}
                href={industry.href}
                className="group overflow-hidden border border-steel-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[1.75] overflow-hidden bg-paper">
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center border border-white/70 bg-white/95 text-navy-950 shadow-sm">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex min-h-[165px] flex-col p-5 sm:p-6">
                  <h3 className="text-base font-bold text-navy-950">
                    {industry.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                    {industry.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-navy-950 group-hover:text-orange-600">
                    View solutions <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
