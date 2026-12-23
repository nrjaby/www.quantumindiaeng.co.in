"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { NavLink } from "@/types/site";
import { withPublicBasePath } from "@/lib/public-path";
import {
  desktopNavigation,
  industryMenuGroups,
  navigation,
  productMenuGroups,
  resourceNavigation,
} from "@/data/navigation";

type DropdownId = "products" | "industries" | "resources";
type NavigationGroup = { title: string; links: NavLink[] };

const dropdownGroups: Record<DropdownId, NavigationGroup[]> = {
  products: productMenuGroups,
  industries: industryMenuGroups,
  resources: [{ title: "Resources", links: resourceNavigation }],
};

function isActiveRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

function linkClasses(active: boolean) {
  return `header-link whitespace-nowrap text-[0.72rem] font-semibold transition-colors hover:text-orange-600 ${
    active ? "text-orange-600" : "text-navy-950"
  }`;
}

function DesktopDropdown({
  id,
  label,
  href,
  active,
  pathname,
  groups,
  open,
  onOpen,
  onClose,
}: {
  id: DropdownId;
  label: string;
  href: string;
  active: boolean;
  pathname: string;
  groups: NavigationGroup[];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative flex h-full items-center gap-0.5"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          onClose();
          triggerRef.current?.focus();
        }
      }}
    >
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={linkClasses(active)}
        onClick={onClose}
      >
        {label}
      </Link>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Toggle ${label} navigation`}
        aria-expanded={open}
        aria-controls={`desktop-${id}-navigation`}
        className="flex h-8 w-5 items-center justify-center text-navy-950 transition-colors hover:text-orange-600"
        onClick={onOpen}
      >
        <ChevronDown
          size={13}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={`desktop-${id}-navigation`}
        aria-hidden={!open}
        inert={!open}
        className={`nav-dropdown nav-dropdown--${id} ${open ? "is-open" : ""}`}
      >
        <div className="nav-dropdown-grid">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="nav-dropdown-heading">{group.title}</h2>
              {group.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActiveRoute(pathname, link.href) ? "page" : undefined}
                  className="nav-dropdown-link"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        {id === "products" ? (
          <Link
            href="/products"
            className="flex items-center justify-between border-t border-steel-100 px-6 py-3 text-xs font-bold text-navy-950 hover:text-orange-600"
            onClick={onClose}
          >
            Browse all products <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function MobileDropdown({
  id,
  label,
  href,
  active,
  pathname,
  groups,
  open,
  onToggle,
  onClose,
  onNavigate,
}: {
  id: DropdownId;
  label: string;
  href: string;
  active: boolean;
  pathname: string;
  groups: NavigationGroup[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: () => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="mobile-navigation-item">
      <div className="mobile-navigation-row">
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={`mobile-navigation-link ${
            active ? "text-orange-600" : "text-navy-950"
          }`}
          onClick={onNavigate}
        >
          {label}
        </Link>
        <button
          ref={triggerRef}
          type="button"
          aria-label={`Toggle ${label} navigation`}
          aria-expanded={open}
          aria-controls={`mobile-${id}-navigation`}
          className="mobile-navigation-toggle"
          onClick={onToggle}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              event.preventDefault();
              event.stopPropagation();
              onClose();
              triggerRef.current?.focus();
            }
          }}
        >
          <ChevronDown
            size={17}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>
      <div
        id={`mobile-${id}-navigation`}
        aria-hidden={!open}
        inert={!open}
        className={`mobile-navigation-links ${open ? "is-open" : ""}`}
      >
        {groups.map((group) => (
          <div key={group.title} className="mobile-navigation-group">
            <h3 className="nav-dropdown-heading">{group.title}</h3>
            {group.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActiveRoute(pathname, link.href) ? "page" : undefined}
                className="mobile-navigation-sublink"
                onClick={onNavigate}
              >
                {link.label}
              </Link>
            ))}
          </div>
        ))}
        {id === "products" ? (
          <Link
            href={navigation[3].href}
            className="mobile-navigation-sublink font-bold"
            onClick={onNavigate}
          >
            {navigation[3].label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] =
    useState<DropdownId | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] =
    useState<DropdownId | null>(null);
  const pathname = usePathname();
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const resourcesActive = resourceNavigation.some((item) =>
    isActiveRoute(pathname, item.href),
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenMobileDropdown(null);
    setOpenDesktopDropdown(null);
  };

  const toggleMobileMenu = () => {
    setMenuOpen((open) => !open);
    setOpenMobileDropdown(null);
  };

  const dropdownId = (label: string): DropdownId | null => {
    switch (label) {
      case "Products":
        return "products";
      case "Industries":
        return "industries";
      case "Resources":
        return "resources";
      default:
        return null;
    }
  };

  const dropdownActive = (id: DropdownId) => {
    if (id === "resources") {
      return resourcesActive;
    }
    return isActiveRoute(pathname, id === "products" ? "/products" : "/industries");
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
          className="hidden h-full items-center gap-2 xl:flex 2xl:gap-4"
        >
          {desktopNavigation.map((item) => {
            const id = dropdownId(item.label);
            if (id) {
              return (
                <DesktopDropdown
                  key={item.label}
                  id={id}
                  label={item.label}
                  href={item.href}
                  active={dropdownActive(id)}
                  pathname={pathname}
                  groups={dropdownGroups[id]}
                  open={openDesktopDropdown === id}
                  onOpen={() => setOpenDesktopDropdown(id)}
                  onClose={() => setOpenDesktopDropdown(null)}
                />
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActiveRoute(pathname, item.href) ? "page" : undefined}
                className={linkClasses(isActiveRoute(pathname, item.href))}
                onFocus={() => setOpenDesktopDropdown(null)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact#enquiry"
          className="button-primary desktop-quote-link min-h-10 shrink-0 px-4 text-[0.7rem]"
        >
          Enquiry <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        <button
          ref={mobileMenuButtonRef}
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center text-navy-950 xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMobileMenu}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
            mobileMenuButtonRef.current?.focus();
          }
        }}
        className={`mobile-navigation-panel absolute inset-x-0 top-full border-b border-steel-100 bg-white px-5 pb-5 pt-2 shadow-lg xl:hidden ${
          menuOpen ? "is-open" : ""
        }`}
      >
        {desktopNavigation.map((item) => {
          const id = dropdownId(item.label);
          if (id) {
            return (
              <MobileDropdown
                key={item.label}
                id={id}
                label={item.label}
                href={item.href}
                active={dropdownActive(id)}
                pathname={pathname}
                groups={dropdownGroups[id]}
                open={openMobileDropdown === id}
                onToggle={() =>
                  setOpenMobileDropdown((open) => (open === id ? null : id))
                }
                onClose={() => setOpenMobileDropdown(null)}
                onNavigate={closeMenu}
              />
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActiveRoute(pathname, item.href) ? "page" : undefined}
              className={`mobile-navigation-item flex min-h-12 items-center text-sm font-semibold ${
                isActiveRoute(pathname, item.href) ? "text-orange-600" : "text-navy-950"
              }`}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          );
        })}
        <div className="mt-4 flex flex-col gap-3">
          <Link
            href="/contact#enquiry"
            className="button-primary justify-center"
            onClick={closeMenu}
          >
            Enquiry <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/downloads"
            className="inline-flex min-h-10 items-center justify-center border border-steel-200 text-sm font-semibold text-navy-950"
            onClick={closeMenu}
          >
            Download catalogue
          </Link>
        </div>
      </nav>
    </header>
  );
}
