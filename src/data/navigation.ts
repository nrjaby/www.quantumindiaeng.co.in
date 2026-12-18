import type { NavLink } from "@/types/site";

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
  navigation[4],
  navigation[5],
  navigation[6],
  navigation[7],
  navigation[8],
  navigation[9],
  navigation[10],
];

export const productMenuGroups = [
  {
    title: "By product type",
    links: [
      { label: "Control valves", href: "/products?category=Control%20Valves" },
      { label: "Steam traps", href: "/products?category=Steam%20Traps" },
      { label: "Safety valves", href: "/products?category=Safety%20Valves" },
      { label: "Check valves", href: "/products?category=Check%20Valves" },
      { label: "Strainers", href: "/products?category=Strainers" },
      { label: "Positioners", href: "/products?category=Positioners" },
    ],
  },
  {
    title: "By industry",
    links: [
      { label: "Oil & gas", href: "/industries/oil-gas" },
      { label: "Power & energy", href: "/industries/power-energy" },
      { label: "Pharmaceutical", href: "/industries/pharmaceutical" },
      { label: "Food & beverage", href: "/industries/food-beverage" },
      { label: "Chemical", href: "/industries/chemical" },
    ],
  },
  {
    title: "By application",
    links: [
      { label: "Energy efficiency", href: "/services#energy-efficiency" },
      { label: "Condensate recovery", href: "/services#condensate-recovery" },
      { label: "Reliability & uptime", href: "/services#reliability" },
      { label: "Engineering support", href: "/services" },
      { label: "Talk to an engineer", href: "/contact" },
    ],
  },
];
