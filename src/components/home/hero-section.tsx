import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-navy-950 text-white sm:min-h-[640px] lg:min-h-[690px]">
      <Image
        src={homeContent.heroImage}
        alt="Industrial processing plant with steam and pipework"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#142b40]/95 via-[#142b40]/75 to-[#142b40]/30" />

      <div className="page-gutter relative z-10 mx-auto w-full max-w-[1440px] py-20">
        <div className="max-w-[800px]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75 sm:text-sm">
            Quantum India Engineering
            <span className="mx-2 text-orange-500" aria-hidden="true">
              /
            </span>
            Ghaziabad, India
          </p>
          <h1 className="mt-6 max-w-[760px] text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.04em]">
            Steam systems engineered for reliable industry.
          </h1>
          <p className="mt-6 max-w-[620px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            Practical steam engineering, industrial flow solutions and process
            automation support for teams specifying and operating critical
            systems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="button-primary">
              Explore products <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact#enquiry" className="button-outline">
              Contact our experts <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-7 text-xs font-medium text-white/65 sm:text-sm">
            Steam Engineering &amp; Process Automation
          </p>
        </div>
      </div>
    </section>
  );
}
