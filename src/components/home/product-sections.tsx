import { ArrowRight, Cog, Droplets, Gauge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/home";
import type { FeaturedProduct, ProductRange } from "@/types/site";

function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkText,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkText: string;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title mt-4 text-navy-950">{title}</h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-steel-700">{description}</p>
      </div>
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
      >
        {linkText} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function ProductRangeCard({ item }: { item: ProductRange }) {
  const Icon =
    item.icon === "steam" ? Droplets : item.icon === "valve" ? Gauge : Cog;

  return (
    <Link
      href={item.href}
      className="group flex min-h-[220px] flex-col border-b border-steel-200 px-5 py-6 last:border-b-0 hover:bg-paper/60 sm:px-7 md:min-h-[240px] md:border-b-0 md:border-r md:last:border-r-0"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center bg-paper text-navy-900">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="text-right text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
          Product range
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold text-navy-950">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
        {item.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-navy-950 group-hover:text-orange-600">
        View products <ArrowRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}

export function ProductSections() {
  return (
    <>
      <section id="products" className="scroll-mt-[72px] py-16 sm:py-[88px]">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <SectionHeading
            eyebrow="Product and system overview"
            title="Solutions for steam, flow control and automation."
            description="Explore key equipment families for steam systems, process control and industrial applications."
            href="/products/categories"
            linkText="View all categories"
          />
          <div className="grid border-y border-steel-200 md:grid-cols-3">
            {homeContent.productRanges.map((item) => (
              <ProductRangeCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-[88px]">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-center justify-between gap-5 md:mb-10">
            <h2 className="text-3xl font-extrabold tracking-[-0.035em] text-navy-950 sm:text-4xl">
              Popular products
            </h2>
            <Link
              href="/products"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-steel-200 px-4 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950"
            >
              View all products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {homeContent.products.map((product: FeaturedProduct) => (
              <article
                key={product.name}
                className="flex min-h-[440px] flex-col overflow-hidden border border-steel-200 bg-white transition-shadow hover:shadow-md"
              >
                <Link
                  href={product.href}
                  aria-label={`View ${product.name}`}
                  className="group relative block aspect-[1.2] overflow-hidden bg-paper"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
                    <span className="h-px w-5 bg-orange-500" aria-hidden="true" />
                    <span>
                      {product.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy-950">
                    <Link href={product.href} className="hover:text-orange-600">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-steel-700">
                    {product.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-steel-100 pt-4">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-2 text-xs font-bold text-navy-950 hover:text-orange-600"
                    >
                      View details <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact#enquiry"
                      className="text-xs font-bold text-orange-600 hover:text-navy-950"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-steel-500">
            Product examples are illustrative. Confirm availability and
            specifications with Quantum India Engineering.
          </p>
        </div>
      </section>

      <section className="bg-navy-950 text-white">
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 py-14 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.13em] text-orange-300">
              Improve system performance
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
              Make every part of your flow system work harder.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
              Reviewing traps, control points and operating practices can help
              teams identify opportunities to reduce losses and improve uptime.
            </p>
            <Link href="/services#energy-efficiency" className="button-primary mt-6">
              Explore engineering support <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <div className="border-b border-white/20 pb-5">
              <p className="text-3xl font-extrabold sm:text-4xl">01</p>
              <p className="mt-2 text-xs leading-5 text-white/65">Review operating conditions</p>
            </div>
            <div className="border-b border-white/20 pb-5">
              <p className="text-3xl font-extrabold sm:text-4xl">02</p>
              <p className="mt-2 text-xs leading-5 text-white/65">Identify system losses</p>
            </div>
            <div className="pt-1">
              <p className="text-3xl font-extrabold sm:text-4xl">03</p>
              <p className="mt-2 text-xs leading-5 text-white/65">Prioritize practical actions</p>
            </div>
            <div className="pt-1">
              <p className="text-3xl font-extrabold sm:text-4xl">04</p>
              <p className="mt-2 text-xs leading-5 text-white/65">Track performance over time</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
