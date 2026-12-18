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
      className="group flex min-h-[230px] flex-col border-b border-steel-200 px-5 py-7 transition-colors last:border-b-0 hover:bg-[#f8fafc] sm:px-7 md:min-h-[260px] md:border-b-0 md:border-r md:last:border-r-0"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-steel-100 text-navy-900">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="text-right">
          <span className="block text-3xl font-extrabold leading-none text-navy-950">
            {item.productCount}
          </span>
          <span className="mt-1 block text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
            Products
          </span>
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
      <section id="products" className="scroll-mt-[62px] py-16 sm:py-[88px]">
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
              <Link
                key={product.name}
                href={product.href}
                className="group flex min-h-[510px] flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[1.25] overflow-hidden bg-[#f8fafc]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-navy-950 px-2 py-1 text-[0.58rem] font-bold uppercase tracking-[0.08em] text-white">
                      {product.brand}
                    </span>
                    <span className="text-[0.58rem] font-bold uppercase tracking-[0.08em] text-steel-500">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy-950">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-steel-700">
                    {product.summary}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-steel-100 pt-4">
                    {product.specifications?.map((specification) => (
                      <div key={specification.label}>
                        <dt className="text-[0.58rem] font-bold uppercase tracking-[0.08em] text-steel-500">
                          {specification.label}
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-navy-950">
                          {specification.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-auto inline-flex items-center gap-2 border-t border-steel-100 pt-4 text-xs font-bold text-navy-950">
                    Explore product <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#060e1e] text-white">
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
