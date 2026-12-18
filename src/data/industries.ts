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
    slug: "oil-gas",
    name: "Oil & gas",
    description:
      "Flow equipment for processing, storage and transfer systems with demanding pressure and material requirements.",
    image: image("photo-1516937941344-00b4e0337589"),
    applications: ["Refinery utilities", "Pipelines", "Process skids"],
    solutions: ["Isolation valves", "Control valves", "Pressure protection"],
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
    slug: "chemical",
    name: "Chemical",
    description:
      "Material and valve options selected around process media, pressure and temperature.",
    image: image("photo-1567789884554-0b844b597180"),
    applications: ["Batch processing", "Reaction lines", "Solvent handling"],
    solutions: ["Control valves", "Check valves", "Strainers"],
  },
  {
    slug: "water-wastewater",
    name: "Water & wastewater",
    description:
      "Isolation and control products for treatment plants, utility networks and distribution.",
    image: image("photo-1530053969600-caed2596d242"),
    applications: ["Treatment plants", "Pumping stations", "Distribution"],
    solutions: ["Butterfly valves", "Check valves", "Strainers"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
