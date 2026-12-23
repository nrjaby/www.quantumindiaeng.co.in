import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { companyDetails } from "@/data/company";
import {
  getProductCategoryHref,
  productCategories,
} from "@/data/products";

const navigationLinks = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Brands", href: "/brands" },
  { label: "Downloads", href: "/downloads" },
  { label: "Blog", href: "/blog" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="page-gutter mx-auto grid max-w-[1440px] gap-9 py-11 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.2fr] lg:gap-10 lg:py-12">
        <div>
          <Link
            href="/"
            aria-label="Quantum India Engineering home"
            className="inline-flex flex-col"
          >
            <h2 className="text-xl font-bold tracking-tight text-white">
              Quantum India Engineering
            </h2>
            <span className="mt-1 text-xs font-medium text-white/65">
              Steam Engineering &amp; Process Automation
            </span>
          </Link>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em]">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navigationLinks.map((item) => (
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
            Product categories
          </h2>
          <ul className="mt-4 space-y-2.5">
            {productCategories.map((category) => (
              <li key={category}>
                <Link
                  href={getProductCategoryHref(category)}
                  className="text-xs text-white/65 transition-colors hover:text-white"
                >
                  {category}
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
            <div>
              <h3 className="text-sm font-semibold leading-5 text-white">
                {companyDetails.name}
              </h3>
              <p className="mt-0.5 leading-5 text-white/65">
                {companyDetails.specialization}
              </p>
            </div>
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
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/15 pt-3">
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
              <Link href="/downloads" className="hover:text-white">
                Downloads
              </Link>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="page-gutter border-t border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 py-4 text-[0.68rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {companyDetails.name}. All rights reserved.</p>
          <p>Steam Engineering &amp; Process Automation</p>
        </div>
      </div>
    </footer>
  );
}
