import { withPublicBasePath } from "@/lib/public-path";

export const services = [
  {
    number: "01",
    id: "product-selection",
    title: "Product selection assistance",
    description:
      "Review available catalogue options against the stated application and technical requirements.",
  },
  {
    number: "02",
    id: "application-guidance",
    title: "Industrial application guidance",
    description:
      "Discuss operating conditions and equipment duty to help frame product enquiries and selection requirements.",
  },
  {
    number: "03",
    id: "technical-coordination",
    title: "Technical coordination",
    description:
      "Coordinate technical information and product requirements through the enquiry process.",
  },
  {
    number: "04",
    id: "product-supply",
    title: "Product supply support",
    description:
      "Coordinate product enquiries and supply requirements; confirm specific products and terms for each enquiry.",
  },
  {
    number: "05",
    id: "documentation-assistance",
    title: "Documentation assistance",
    description:
      "Help identify available product references and documentation for a specific model or project.",
  },
];

export const downloadResources = [
  {
    type: "Product overview",
    title: "Quantum India Engineering product overview",
    description:
      "An introduction to product families and application support from Quantum India Engineering.",
    file: withPublicBasePath("/downloads/quantum-india-engineering-product-overview.txt"),
  },
  {
    type: "Technical reference",
    title: "Valve selection checklist",
    description:
      "Operating details to collect when reviewing a valve for an industrial application.",
    file: withPublicBasePath("/downloads/valve-selection-checklist.txt"),
  },
  {
    type: "Application worksheet",
    title: "Process information checklist",
    description:
      "A preparation list for product and application discussions with our team.",
    file: withPublicBasePath("/downloads/application-information.txt"),
  },
];
