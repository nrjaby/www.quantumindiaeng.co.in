import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { withPublicBasePath } from "@/lib/public-path";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src={withPublicBasePath("/images/site/process-plant.jpg")}
        alt="Industrial steam and flow-control process plant"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,43,64,.96),rgba(20,43,64,.82)_52%,rgba(20,43,64,.38))]" />
      <div className="page-gutter relative mx-auto max-w-[1440px]">
        <div className="grid min-h-[560px] items-center py-16 sm:min-h-[620px] sm:py-20 lg:min-h-[660px]">
          <div className="max-w-[680px]">
            <span className="eyebrow text-orange-300">Steam engineering &amp; process automation</span>
            <h1 className="mt-5 text-[clamp(2.8rem,6vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.055em] text-white">
              Complete Steam &amp; Process Solutions.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              System support, industrial valve selection and process equipment coordination for reliable steam and flow-control applications.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact#enquiry" className="button-primary">
                Request a Quote <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/downloads" className="button-outline">
                Download Catalogue <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <div className="grid border-t border-white/20 sm:grid-cols-3">
          {[
            ["ARI Armaturen", "Catalogue brand"],
            ["Steam systems", "Process equipment"],
            ["Technical support", "Product coordination"],
          ].map(([title, detail]) => (
            <div key={title} className="border-b border-white/20 px-0 py-5 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
              <p className="text-lg font-bold text-white">{title}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/60">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
