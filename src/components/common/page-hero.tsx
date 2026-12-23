import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy-950/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f1b3d]/55 via-transparent to-[#0f1b3d]/20" />

      <div className="page-gutter relative mx-auto max-w-[1440px] py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-7">
          <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium text-white/70">
            {breadcrumbs.map((item, index) => (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
                {item.href ? (
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="eyebrow text-orange-300">{eyebrow}</span>
          <h1 className="mt-4 text-[clamp(2.25rem,4vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.045em]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-7">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

export function LightPageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="bg-white">
      <div className="page-gutter mx-auto max-w-[1440px] pt-7">
        <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((item, index) => (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-2"
              >
                {index > 0 && (
                  <ChevronRight size={13} aria-hidden="true" />
                )}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-orange-600"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-navy-950">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid items-center gap-8 py-9 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-14">
          <div className="max-w-2xl">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="section-title mt-4 text-navy-950">{title}</h1>
            <p className="mt-4 text-sm leading-7 text-steel-700 sm:text-base">
              {description}
            </p>
          </div>
          <div className="relative aspect-[1.4] min-h-[200px] overflow-hidden border border-steel-200 bg-paper sm:min-h-[300px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
