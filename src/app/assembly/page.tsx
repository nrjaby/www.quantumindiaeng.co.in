import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AssemblyExamples } from "@/components/assembly-examples";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Assembly",
  description:
    "Explore representative valve, positioner and steam-trap assembly packages and the requirements to confirm for each project.",
};

const assemblySteps = [
  "Confirm valve, actuator and service requirements.",
  "Review mounting, interface and accessory details.",
  "Coordinate assembly documentation and inspection needs.",
  "Prepare the package for delivery and commissioning support.",
];

export default function AssemblyPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src={withPublicBasePath("/images/assembly/control-valve-batch-assembly.jpg")}
          alt="Batch of industrial control valve assemblies"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/80" />
        <div className="page-gutter relative mx-auto max-w-[1440px] py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs text-white/70">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">Assembly</li>
            </ol>
          </nav>
          <span className="eyebrow text-orange-300">Assembly and coordination</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.045em]">
            Assembly support shaped around the application.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Bring valve, actuator, positioner and steam-system requirements
            together before confirming a package for your project.
          </p>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="eyebrow">Assembly support</span>
            <h2 className="section-title mt-4 text-navy-950">
              Confirm the details before equipment is specified.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              Assembly and package requirements vary by product and site. Share
              the project scope, equipment data and applicable documentation
              so the right coordination steps can be confirmed.
            </p>
            <Link href="/contact#enquiry" className="button-primary mt-6">
              Discuss assembly needs <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <ol className="divide-y divide-steel-200 border-y border-steel-200">
            {assemblySteps.map((step, index) => (
              <li key={step} className="flex gap-4 py-5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-xs font-bold text-navy-950">
                  {index + 1}
                </span>
                <p className="flex-1 text-sm leading-6 text-steel-700">{step}</p>
                <Check size={16} className="mt-1 shrink-0 text-orange-600" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AssemblyExamples />
    </main>
  );
}
