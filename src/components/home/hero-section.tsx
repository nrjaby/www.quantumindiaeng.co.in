import Image from "next/image";
import { companyStats, homeContent } from "@/data/home";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[813px] overflow-hidden bg-navy-950 text-white md:min-h-[740px] lg:min-h-[774px]">
      <Image
        src={homeContent.heroImage}
        alt="Industrial processing plant and pipework"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy-950/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060e1e]/80 via-transparent to-[#0f1b3d]/20" />

      <div className="page-gutter relative z-10 mx-auto flex min-h-[813px] max-w-[1440px] items-center pb-40 pt-20 md:min-h-[740px] md:pb-24 lg:min-h-[774px]">
        <div className="max-w-[790px]">
          <h1 className="text-[clamp(2.3rem,4.35vw,3.9rem)] font-extrabold leading-[1.14] tracking-[-0.045em]">
            Steam & process systems. Engineered for industry.
          </h1>
          <p className="mt-6 max-w-[590px] text-[0.95rem] leading-7 text-white/80 sm:text-base sm:leading-7">
            Quantum India Engineering brings steam engineering, industrial
            valve solutions and process automation together to support
            dependable plant operations.
          </p>
        </div>
      </div>

      <div className="page-gutter absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] pb-7 sm:pb-8">
        <dl className="grid max-w-[700px] grid-cols-2 gap-x-8 gap-y-5 border-t border-white/25 pt-5 md:grid-cols-3 md:gap-x-12">
          {companyStats.slice(0, 3).map((stat) => (
            <div key={stat.label}>
              <dt className="text-[2rem] font-extrabold leading-none tracking-tight sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-xs leading-5 text-white/70">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
