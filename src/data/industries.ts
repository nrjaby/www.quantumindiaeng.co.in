export type Industry = {
  slug: string;
  name: string;
  description: string;
  image: string;
  applications: string[];
  solutions: string[];
};

const image = (photoId: string, width = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;

export const industries: Industry[] = [
  {
    slug: "textile",
    name: "Textile",
    description:
      "Steam and flow-control support for process heating, finishing and utility services.",
    image: image("photo-1516937941344-00b4e0337589"),
    applications: ["Process heating", "Dyeing and finishing", "Utility distribution"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
  },
  {
    slug: "power-energy",
    name: "Power & energy",
    description:
      "Valve and steam-system support for generation, distribution and utility services.",
    image: image("photo-1473341304170-971dccb5ac1e"),
    applications: ["Boiler houses", "Steam headers", "Cooling water"],
    solutions: ["Steam traps", "Safety valves", "Control valves"],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    description:
      "Process and utility components selected for controlled production and cleaning systems.",
    image: image("photo-1581092160607-ee22621dd758"),
    applications: ["Process utilities", "Clean steam", "CIP/SIP systems"],
    solutions: ["Control valves", "Steam traps", "Instrumentation"],
  },
  {
    slug: "food-beverage",
    name: "Food & beverage",
    description:
      "Flow-control products for production utilities, heating and process services.",
    image: image("photo-1581092160562-40aa08e78837"),
    applications: ["Dairy", "Breweries", "Edible oils"],
    solutions: ["Steam traps", "Control valves", "Isolation valves"],
  },
  {
    slug: "packaging",
    name: "Packaging",
    description:
      "Steam and flow-control support for production utilities and packaging operations.",
    image: image("photo-1567789884554-0b844b597180"),
    applications: ["Process utilities", "Heating services", "Compressed-air systems"],
    solutions: ["Control valves", "Steam traps", "Pressure reducing valves"],
  },
  {
    slug: "rubber-tyre",
    name: "Rubber & tyre",
    description:
      "Steam and flow-control support for mixing, curing and production utility systems.",
    image: image("photo-1530053969600-caed2596d242"),
    applications: ["Mixing operations", "Curing processes", "Production utilities"],
    solutions: ["Steam traps", "Control valves", "Pressure reducing valves"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
