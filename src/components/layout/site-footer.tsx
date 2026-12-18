import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { companyDetails } from "@/data/company";

const exploreLinks = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Assembly", href: "/assembly" },
];

const resourceLinks = [
  { label: "Brands & partners", href: "/brands" },
  { label: "Downloads", href: "/downloads" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="page-gutter mx-auto grid max-w-[1440px] gap-9 py-11 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr] lg:gap-10 lg:py-12">
        <div>
          <Link href="/" aria-label="Quantum India Engineering home" className="inline-flex">
            <Image
              src="/images/brands/quantum-india-engineering-logo.png"
              alt="Quantum India Engineering — Steam Engineering & Process Automation"
              width={1580}
              height={380}
              sizes="250px"
              className="h-auto w-[250px] max-w-full object-contain"
            />
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-6 text-white/65">
            Engineering confidence into every connection with practical flow
            solutions and dependable support.
          </p>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em]">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em]">
            Resources
          </h2>
          <ul className="mt-4 space-y-2.5">
            {resourceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em]">
            Get in touch
          </h2>
          <div className="mt-4 space-y-3 text-xs leading-5 text-white/65">
            <p className="font-semibold text-white">{companyDetails.name}</p>
            <p>{companyDetails.specialization}</p>
            <address className="space-y-2 not-italic">
              <p>{companyDetails.address}</p>
              <p>
                Mob:{" "}
                <a
                  href="tel:+917388807828"
                  className="transition-colors hover:text-white"
                >
                  {companyDetails.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${companyDetails.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {companyDetails.email}
                </a>
              </p>
            </address>
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-orange-400"
            >
              Contact our team <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div className="page-gutter border-t border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 py-4 text-[0.68rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {companyDetails.name}. All rights reserved.</p>
          <p>Engineered for uptime. Built on trust.</p>
        </div>
      </div>
    </footer>
  );
}
