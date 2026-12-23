import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { withPublicBasePath } from "@/lib/public-path";

export function HeroSection() {
  return (
    <section className="page-gutter overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">Steam engineering &amp; process automation</span>
          <h1 className="mt-5 text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] tracking-[-0.055em] text-navy-950">
            Engineered Flow Control Solutions.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-steel-700 sm:text-lg sm:leading-8">
            Quantum India Engineering supplies industrial valves, steam-system
            components, pumps and instrumentation, with product selection
            assistance and technical coordination for industrial applications.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="button-primary">
              Explore Products <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact#enquiry"
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-3 border border-steel-200 bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950 hover:bg-paper"
            >
              Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-steel-200 pt-5 text-xs font-semibold text-steel-500 sm:text-sm">
            <span>Industrial valves &amp; pumps</span>
            <span>Steam systems</span>
            <span>Product selection support</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
          <div className="absolute -bottom-3 -left-3 -right-3 top-3 border border-steel-200 sm:-bottom-4 sm:-left-4 sm:-right-4 sm:top-4" />
          <div className="relative aspect-[1.15] overflow-hidden bg-paper">
            <Image
              src={withPublicBasePath(
                "/images/products/industrial-machine-valves.jpg",
              )}
              alt="Handwheel valves and pipework in an industrial setting"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 border border-white/70 bg-white/95 px-4 py-3 shadow-sm sm:bottom-6 sm:left-6">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-orange-600">
                Flow control
              </p>
              <p className="mt-1 text-sm font-bold text-navy-950">
                Equipment for process systems
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
