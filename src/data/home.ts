import type {
  Article,
  FeaturedProduct,
  ImageCard,
  ProductRange,
} from "@/types/site";
import { productCategories, products } from "@/data/products";

const unsplash = (photoId: string, width = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;

const featuredProductSlugs = [
  "pneumatic-globe-control-valve",
  "thermostatic-steam-trap",
  "digital-valve-positioner",
  "spring-loaded-safety-valve",
];

export const homeContent = {
  heroImage: unsplash("photo-1516937941344-00b4e0337589", 2200),
  productRanges: [
    {
      title: "Control valves",
      description:
        "Flow, pressure and temperature control for demanding process duties.",
      category: "Control Valves",
      productCount: products.filter(
        (product) => product.category === "Control Valves",
      ).length,
      icon: "valve",
      href: "/products?category=Control%20Valves",
    },
    {
      title: "Steam traps",
      description:
        "Condensate management options for efficient, reliable steam systems.",
      category: "Steam Traps",
      productCount: products.filter(
        (product) => product.category === "Steam Traps",
      ).length,
      icon: "steam",
      href: "/products?category=Steam%20Traps",
    },
    {
      title: "Positioners & automation",
      description:
        "Positioning and instrumentation options for responsive control loops.",
      category: "Positioners",
      productCount: products.filter(
        (product) => product.category === "Positioners",
      ).length,
      icon: "automation",
      href: "/products?category=Positioners",
    },
  ] satisfies ProductRange[],
  categories: [
    {
      title: "Control valves",
      description: "Modulating equipment for flow, pressure and temperature.",
      image: "/images/products/actuated-control-valves.jpg",
      imageFit: "contain",
      href: "/products?category=Control%20Valves",
    },
    {
      title: "Steam systems",
      description: "Components that support reliable process heating.",
      image: "/images/products/steam-trap-cutaway.jpg",
      imageFit: "contain",
      href: "/products?category=Steam%20Traps",
    },
    {
      title: "Isolation valves",
      description: "Robust shut-off solutions for utility and process lines.",
      image: "/images/products/globe-valve-cutaway.jpg",
      imageFit: "contain",
      href: "/products?category=Isolation%20Valves",
    },
    {
      title: "Safety and relief",
      description: "Pressure protection for critical operating conditions.",
      image: "/images/products/safety-valve-cutaway.jpg",
      imageFit: "contain",
      href: "/products?category=Safety%20Valves",
    },
    {
      title: "Check valves",
      description: "Non-return protection for pumps and process equipment.",
      image: unsplash("photo-1516937941344-00b4e0337589", 900),
      href: "/products?category=Check%20Valves",
    },
    {
      title: "Instrumentation",
      description: "Positioning and feedback for responsive control loops.",
      image: unsplash("photo-1581091226825-a6a2a5aee158", 900),
      href: "/products?category=Positioners",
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
      href: `/products/${product.slug}`,
      summary: product.summary,
      specifications: product.specifications.slice(0, 2),
    })) satisfies FeaturedProduct[],
  industries: [
    {
      title: "Oil & gas",
      description: "Equipment for upstream, midstream and downstream duties.",
      image: unsplash("photo-1516937941344-00b4e0337589", 1000),
      href: "/industries/oil-gas",
    },
    {
      title: "Power & energy",
      description: "Dependable flow components for utility and generation systems.",
      image: unsplash("photo-1473341304170-971dccb5ac1e", 1000),
      href: "/industries/power-energy",
    },
    {
      title: "Pharmaceutical",
      description: "Process equipment selected for controlled production environments.",
      image: unsplash("photo-1581092160607-ee22621dd758", 1000),
      href: "/industries/pharmaceutical",
    },
    {
      title: "Food & beverage",
      description: "Flow solutions for hygienic production and utility systems.",
      image: unsplash("photo-1581092160562-40aa08e78837", 1000),
      href: "/industries/food-beverage",
    },
    {
      title: "Chemical",
      description: "Materials and valve options selected for process media.",
      image: unsplash("photo-1567789884554-0b844b597180", 1000),
      href: "/industries/chemical",
    },
    {
      title: "Water & wastewater",
      description: "Isolation and control for treatment and distribution networks.",
      image: unsplash("photo-1530053969600-caed2596d242", 1000),
      href: "/industries/water-wastewater",
    },
  ] satisfies ImageCard[],
  partners: ["ARCADIA", "NORDEN", "FLUXON", "KELMAR", "VECTRA"],
  articles: [
    {
      category: "Engineering",
      date: "May 16, 2025",
      title: "Selecting a valve for demanding process conditions",
      image: unsplash("photo-1581092160562-40aa08e78837", 1000),
      href: "/blog/selecting-process-valves",
    },
    {
      category: "Maintenance",
      date: "April 28, 2025",
      title: "Practical steps for longer pump service life",
      image: unsplash("photo-1581092580497-e0d23cbdf1dc", 1000),
      href: "/blog/pump-service-life",
    },
    {
      category: "Operations",
      date: "April 02, 2025",
      title: "Improving reliability in industrial utility systems",
      image: unsplash("photo-1516937941344-00b4e0337589", 1000),
      href: "/blog/industrial-system-reliability",
    },
  ] satisfies Article[],
  testimonials: [
    {
      quote:
        "Quantum India Engineering's team understood the operating constraints from day one. Their technical support made a complex package straightforward.",
      name: "Operations Director",
      company: "Regional Water Utility",
    },
    {
      quote:
        "We value a partner who follows through. The product guidance and delivery coordination have been consistently dependable.",
      name: "Project Procurement Lead",
      company: "Process Engineering Group",
    },
  ],
};

export const companyStats = [
  { value: String(products.length), label: "products listed" },
  { value: String(homeContent.industries.length), label: "industry areas" },
  { value: String(productCategories.length), label: "product categories" },
];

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
