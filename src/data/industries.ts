import { withPublicBasePath } from "@/lib/public-path";

export type Industry = {
  slug: string;
  name: string;
  description: string;
  image: string;
  applications: string[];
  solutions: string[];
};

export const industries: Industry[] = [
  {
    slug: "textile",
    name: "Textile",
    description:
      "Steam and flow-control support for process heating, finishing and utility services.",
    image: withPublicBasePath("/images/industries/textile.jpg"),
    applications: ["Process heating", "Dyeing and finishing", "Utility distribution"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
  },
  {
    slug: "power-energy",
    name: "Power & energy",
    description:
      "Valve and steam-system support for generation, distribution and utility services.",
    image: withPublicBasePath("/images/industries/power_energy.jpg"),
    applications: ["Boiler houses", "Steam headers", "Cooling water"],
    solutions: ["Steam traps", "Safety valves", "Control valves"],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    description:
      "Process and utility components selected for controlled production and cleaning systems.",
    image: withPublicBasePath("/images/industries/pharmaceutical.jpg"),
    applications: ["Process utilities", "Clean steam", "CIP/SIP systems"],
    solutions: ["Control valves", "Steam traps", "Instrumentation"],
  },
  {
    slug: "food-beverage",
    name: "Food & beverage",
    description:
      "Flow-control products for production utilities, heating and process services.",
    image: withPublicBasePath("/images/industries/food_beverage.jpg"),
    applications: ["Dairy", "Breweries", "Edible oils"],
    solutions: ["Steam traps", "Control valves", "Isolation valves"],
  },
  {
    slug: "packaging",
    name: "Packaging",
    description:
      "Steam and flow-control support for production utilities and packaging operations.",
    image: withPublicBasePath("/images/industries/packaging.jpg"),
    applications: ["Process utilities", "Heating services", "Compressed-air systems"],
    solutions: ["Control valves", "Steam traps", "Pressure reducing valves"],
  },
  {
    slug: "rubber-tyre",
    name: "Rubber & tyre",
    description:
      "Steam and flow-control support for mixing, curing and production utility systems.",
    image: withPublicBasePath("/images/industries/rubber_tyre.jpg"),
    applications: ["Mixing operations", "Curing processes", "Production utilities"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
