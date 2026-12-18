import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companyMilestones, companyValues, homeContent } from "@/data/home";

export function IntroSection() {
  return (
    <section id="about" className="scroll-mt-[62px] py-16 sm:py-[88px]">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative min-h-[330px] overflow-hidden bg-steel-100 sm:min-h-[470px]">
            <Image
              src={homeContent.heroImage}
              alt="Industrial processing equipment and pipework"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="eyebrow">About Quantum India Engineering</span>
            <h2 className="section-title mt-4 text-navy-950">
              A practical partner for critical process systems.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel-700 sm:text-base">
              Quantum India Engineering brings steam engineering, process
              automation, trusted products and application knowledge together
              for industrial teams. We focus on the conditions behind each
              requirement, then help customers choose equipment that supports
              reliable operation.
            </p>
            <p className="mt-4 text-sm leading-7 text-steel-700 sm:text-base">
              Our work extends beyond supply: from early technical discussion
              to coordination and ongoing product support.
            </p>

            <div className="mt-7 grid gap-4 border-y border-steel-200 py-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-navy-950">Our mission</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  Help customers make sound engineering choices with dependable
                  products and responsive support.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy-950">Our vision</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  Be a trusted partner for safer, more efficient industrial
                  systems.
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              Read about our company <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-steel-200 pt-10 sm:mt-20 sm:pt-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-orange-500" />
            <h2 className="text-xs font-extrabold uppercase tracking-[0.13em] text-navy-950">
              How we support customers
            </h2>
          </div>
          <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyMilestones.map((milestone) => (
              <li key={milestone.year} className="border-t-2 border-navy-950 pt-4">
                <p className="text-sm font-bold text-orange-600">{milestone.year}</p>
                <h3 className="mt-2 font-bold text-navy-950">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-6 border-t border-steel-200 pt-9 sm:mt-16 sm:grid-cols-3">
          {companyValues.map((value) => (
            <article key={value.title}>
              <h3 className="text-sm font-bold text-navy-950">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
