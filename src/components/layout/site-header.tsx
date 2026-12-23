"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { withPublicBasePath } from "@/lib/public-path";
import {
  desktopNavigation,
  navigation,
  productMenuGroups,
  resourceNavigation,
} from "@/data/navigation";

function isActiveRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

function linkClasses(active: boolean) {
  return `header-link whitespace-nowrap text-[0.72rem] font-semibold transition-colors hover:text-orange-600 ${
    active ? "text-orange-600" : "text-navy-900"
  }`;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const pathname = usePathname();
  const productsActive = isActiveRoute(pathname, "/products");
  const resourcesActive = resourceNavigation.some((item) =>
    isActiveRoute(pathname, item.href),
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsOpen(false);
    setResourcesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-steel-100 bg-white">
      <div className="page-gutter mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Quantum India Engineering home"
          className="flex shrink-0 items-center"
          onClick={closeMenu}
        >
          <Image
            src={withPublicBasePath("/images/brands/quantum-india-engineering-logo.png")}
            alt="Quantum India Engineering — Steam Engineering & Process Automation"
            width={1580}
            height={380}
            sizes="(max-width: 640px) 62vw, 210px"
            priority
            className="h-auto max-h-[54px] w-[clamp(170px,18vw,210px)] object-contain"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-3 xl:flex 2xl:gap-5"
        >
          {desktopNavigation.map((item) =>
            item.label === "Products" ? (
              <div
                key={item.href}
                className="relative flex h-full items-center gap-0.5"
                onMouseLeave={() => setProductsOpen(false)}
              >
                <Link
                  href={item.href}
                  aria-current={productsActive ? "page" : undefined}
                  className={linkClasses(productsActive)}
                  onMouseEnter={() => setProductsOpen(true)}
                  onClick={() => setProductsOpen(false)}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label="Show product navigation"
                  aria-expanded={productsOpen}
                  aria-controls="products-navigation"
                  className="flex h-8 w-5 items-center justify-center text-navy-900 hover:text-orange-600"
                  onClick={() => setProductsOpen((open) => !open)}
                >
                  <ChevronDown
                    size={13}
                    className={`transition-transform ${productsOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="products-navigation"
                  aria-hidden={!productsOpen}
                  inert={!productsOpen}
                  className={`nav-dropdown ${productsOpen ? "is-open" : ""}`}
                >
                  <div className="nav-dropdown-grid">
                    {productMenuGroups.map((group) => (
                      <div key={group.title}>
                        <h2 className="nav-dropdown-heading">{group.title}</h2>
                        {group.links.map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            className="nav-dropdown-link"
                            onClick={() => setProductsOpen(false)}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/products"
                    className="flex items-center justify-between border-t border-steel-100 px-6 py-3 text-xs font-bold text-navy-900 hover:text-orange-600"
                    onClick={() => setProductsOpen(false)}
                  >
                    Browse all products <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : item.label === "Resources" ? (
              <div
                key={item.href}
                className="relative flex h-full items-center gap-0.5"
                onMouseLeave={() => setResourcesOpen(false)}
              >
                <Link
                  href={item.href}
                  aria-current={resourcesActive ? "page" : undefined}
                  className={linkClasses(resourcesActive)}
                  onMouseEnter={() => setResourcesOpen(true)}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label="Show resource navigation"
                  aria-expanded={resourcesOpen}
                  aria-controls="resources-navigation"
                  className="flex h-8 w-5 items-center justify-center text-navy-900 hover:text-orange-600"
                  onClick={() => setResourcesOpen((open) => !open)}
                >
                  <ChevronDown
                    size={13}
                    className={`transition-transform ${resourcesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="resources-navigation"
                  aria-hidden={!resourcesOpen}
                  inert={!resourcesOpen}
                  className={`nav-dropdown nav-dropdown--resources ${resourcesOpen ? "is-open" : ""}`}
                >
                  <div className="nav-dropdown-grid">
                    <div>
                      <h2 className="nav-dropdown-heading">Resources</h2>
                      {resourceNavigation.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="nav-dropdown-link"
                          onClick={() => setResourcesOpen(false)}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActiveRoute(pathname, item.href) ? "page" : undefined}
                className={linkClasses(isActiveRoute(pathname, item.href))}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link
          href="/contact#enquiry"
          className="button-primary desktop-quote-link min-h-10 shrink-0 px-4 text-[0.7rem]"
        >
          Request a Quote <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center text-navy-900 xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`mobile-navigation-panel absolute inset-x-0 top-full border-b border-steel-100 bg-white px-5 pb-5 pt-2 shadow-lg xl:hidden ${
          menuOpen ? "is-open" : ""
        }`}
      >
        {navigation
          .filter((item) => item.label !== "Product Categories")
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActiveRoute(pathname, item.href) ? "page" : undefined}
              className={`flex min-h-11 items-center border-b border-steel-100 text-sm font-semibold ${
                isActiveRoute(pathname, item.href) ? "text-orange-600" : "text-navy-900"
              }`}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        <Link
          href="/products/categories"
          className="flex min-h-11 items-center border-b border-steel-100 pl-4 text-sm font-medium text-steel-700"
          onClick={closeMenu}
        >
          Product categories
        </Link>
        <div className="mt-4 flex flex-col gap-3">
          <Link href="/contact" className="button-primary justify-center" onClick={closeMenu}>
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/downloads"
            className="inline-flex min-h-10 items-center justify-center border border-steel-200 text-sm font-semibold text-navy-900"
            onClick={closeMenu}
          >
            Download catalogue
          </Link>
        </div>
      </nav>
    </header>
  );
}
