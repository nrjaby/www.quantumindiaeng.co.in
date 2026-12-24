import type { NavLink } from "@/types/site";
import { industries } from "@/data/industries";
import {
  getProductCategoryHref,
  productCategories,
} from "@/data/products";

export const navigation: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Product Categories", href: "/products/categories" },
  { label: "Assembly", href: "/assembly" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Brands", href: "/brands" },
  { label: "Downloads", href: "/downloads" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const desktopNavigation = [
  navigation[0],
  navigation[1],
  navigation[2],
  navigation[5],
  navigation[6],
  navigation[7],
  { label: "Resources", href: navigation[8].href },
  navigation[10],
];

export const resourceNavigation = [
  navigation[4],
  navigation[8],
  navigation[9],
];

export const industryMenuGroups = [
  {
    title: "By industry",
    links: industries.map((industry) => ({
      label: industry.name,
      href: `/industries/${industry.slug}`,
    })),
  },
];

export const productMenuGroups = [
  {
    title: "By product type",
    links: productCategories.map((category) => ({
      label: category,
      href: getProductCategoryHref(category),
    })),
  },
  {
    title: "By industry",
    links: [
      { label: "Textile", href: "/industries/textile" },
      { label: "Power & energy", href: "/industries/power-energy" },
      { label: "Pharmaceutical", href: "/industries/pharmaceutical" },
      { label: "Food & beverage", href: "/industries/food-beverage" },
      { label: "Packaging", href: "/industries/packaging" },
      { label: "Rubber & tyre", href: "/industries/rubber-tyre" },
    ],
  },
  {
    title: "By application",
    links: [
      { label: "Energy Efficiency", href: getProductCategoryHref("Steam Traps") },
      { label: "Condensate Recovery", href: getProductCategoryHref("Steam Traps") },
      { label: "Reliability & Uptime", href: getProductCategoryHref("Safety Valves") },
      { label: "Steam Audit & Services", href: "/#services" },
      { label: "Talk to an engineer", href: "/contact" },
    ],
  },
];
