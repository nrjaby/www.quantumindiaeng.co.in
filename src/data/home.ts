import type {
  Article,
  FeaturedProduct,
  ImageCard,
  ProductRange,
} from "@/types/site";
import { getProductCategoryHref, products } from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

const featuredProductSlugs = [
  "ari-ari-stevi-smart-440-441",
  "ari-cona-s",
  "ari-safe-901902",
];

export const homeContent = {
  heroImage: withPublicBasePath("/images/site/process-plant.jpg"),
  introImage: withPublicBasePath("/images/site/process-plant.jpg"),
  expertiseImage: withPublicBasePath("/images/site/steam-plant.jpg"),
  productRanges: [
    {
      title: "Control valves",
      description:
        "Flow, pressure and temperature control for demanding process duties.",
      category: "Control Valves",
      icon: "valve",
      href: getProductCategoryHref("Control Valves"),
    },
    {
      title: "Steam traps",
      description:
        "Condensate management options for efficient, reliable steam systems.",
      category: "Steam Traps",
      icon: "steam",
      href: getProductCategoryHref("Steam Traps"),
    },
    {
      title: "Strainers",
      description:
        "Pipeline debris protection for valves and downstream process equipment.",
      category: "Strainers",
      icon: "automation",
      href: getProductCategoryHref("Strainers"),
    },
  ] satisfies ProductRange[],
  categories: [
    {
      title: "Control Valves",
      description: "Modulating equipment for flow, pressure and temperature.",
      image: withPublicBasePath("/images/products/ari-ari-stevi-smart-440-441.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Control Valves"),
    },
    {
      title: "Steam Traps",
      description: "Components that support reliable process heating.",
      image: withPublicBasePath("/images/products/ari-cona-s.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Steam Traps"),
    },
    {
      title: "Safety Valves",
      description: "Pressure protection for critical operating conditions.",
      image: withPublicBasePath("/images/products/ari-safe-901902.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Safety Valves"),
    },
    {
      title: "Check Valves",
      description: "Non-return protection for pumps and process equipment.",
      image: withPublicBasePath("/images/products/ari-ari-checko-d.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Check Valves"),
    },
    {
      title: "Strainers",
      description: "Pipeline debris protection for downstream equipment.",
      image: withPublicBasePath("/images/products/ari-y-type-strainer-23-050.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Strainers"),
    },
    {
      title: "Globe Valves",
      description: "Shut-off and throttling for steam and process media.",
      image: withPublicBasePath("/images/products/ari-ari-faba-plus-ansi.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Globe Valves"),
    },
    {
      title: "Pressure Reducing Valves",
      description: "Pressure regulation for steam, water and gas systems.",
      image: withPublicBasePath("/images/products/ari-ari-predu.webp"),
      imageFit: "contain",
      href: getProductCategoryHref("Pressure Reducing Valves"),
    },
  ] satisfies ImageCard[],
  products: products
    .filter((product) => featuredProductSlugs.includes(product.slug))
    .sort(
      (productA, productB) =>
        featuredProductSlugs.indexOf(productA.slug) -
        featuredProductSlugs.indexOf(productB.slug),
    )
    .map((product) => ({
      name: product.name,
      brand: product.brand,
      category: product.category,
      image: product.image,
      imageAlt: product.imageAlt,
      href: `/products/${product.slug}`,
      summary: product.summary,
      specifications: product.specifications.slice(0, 2),
    })) satisfies FeaturedProduct[],
  industries: [
    {
      title: "Textile",
      description: "Steam and flow support for process heating and utility services.",
      image: withPublicBasePath("/images/industries/textile.jpg"),
      href: "/industries/textile",
    },
    {
      title: "Power & energy",
      description: "Dependable flow components for utility and generation systems.",
      image: withPublicBasePath("/images/industries/power_energy.jpg"),
      href: "/industries/power-energy",
    },
    {
      title: "Pharmaceutical",
      description: "Process equipment selected for controlled production environments.",
      image: withPublicBasePath("/images/industries/pharmaceutical.jpg"),
      href: "/industries/pharmaceutical",
    },
    {
      title: "Food & beverage",
      description: "Flow solutions for hygienic production and utility systems.",
      image: withPublicBasePath("/images/industries/food_beverage.jpg"),
      href: "/industries/food-beverage",
    },
    {
      title: "Packaging",
      description: "Flow solutions for production utilities and packaging operations.",
      image: withPublicBasePath("/images/industries/packaging.jpg"),
      href: "/industries/packaging",
    },
    {
      title: "Rubber & tyre",
      description: "Steam and flow support for mixing, curing and utility systems.",
      image: withPublicBasePath("/images/industries/rubber_tyre.jpg"),
      href: "/industries/rubber-tyre",
    },
  ] satisfies ImageCard[],
  partners: [],
  articles: [
    {
      category: "Engineering",
      date: "May 16, 2025",
      title: "Selecting a valve for demanding process conditions",
      image: withPublicBasePath("/images/products/actuated-control-valve-cutaway.jpg"),
      href: "/blog/selecting-process-valves",
    },
    {
      category: "Maintenance",
      date: "April 28, 2025",
      title: "Practical steps for longer pump service life",
      image: withPublicBasePath("/images/products/industrial-pumps.jpg"),
      href: "/blog/pump-service-life",
    },
    {
      category: "Operations",
      date: "April 02, 2025",
      title: "Improving reliability in industrial utility systems",
      image: withPublicBasePath("/images/products/shutoff-valve.jpg"),
      href: "/blog/industrial-system-reliability",
    },
  ] satisfies Article[],
};

export const companyMilestones = [
  {
    year: "01",
    title: "Understand the application",
    description: "Review process conditions, operating goals and project scope.",
  },
  {
    year: "02",
    title: "Select suitable equipment",
    description: "Compare product options against technical requirements.",
  },
  {
    year: "03",
    title: "Coordinate the project",
    description: "Align specifications, documentation and supply details.",
  },
  {
    year: "04",
    title: "Support operation",
    description: "Help resolve follow-up questions as equipment enters service.",
  },
];

export const companyValues = [
  {
    title: "Customer commitment",
    description: "We build recommendations around the customer's operating needs.",
  },
  {
    title: "Engineering quality",
    description: "Technical choices are grounded in the application and its constraints.",
  },
  {
    title: "Reliable support",
    description: "Clear communication and dependable follow-through matter at every stage.",
  },
];
