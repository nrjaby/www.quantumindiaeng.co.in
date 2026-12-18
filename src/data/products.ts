export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
  galleryImages?: ProductImage[];
  industries: string[];
  specifications: ProductSpecification[];
  features: string[];
};

export const products: Product[] = [
  {
    slug: "pneumatic-globe-control-valve",
    name: "Pneumatic Globe Control Valve",
    brand: "Norden",
    category: "Control Valves",
    summary:
      "A modulating control valve for accurate flow and pressure regulation in demanding process systems.",
    image: "/images/products/pneumatic-control-valve-cutaway.jpg",
    imageAlt: "Cutaway illustration of a blue pneumatic globe control valve",
    imageFit: "contain",
    galleryImages: [
      {
        src: "/images/products/actuated-control-valve-cutaway.jpg",
        alt: "Cutaway illustration of a blue control valve with diaphragm actuator",
      },
    ],
    industries: ["Chemical", "Power & Energy", "Food & Beverage"],
    specifications: [
      { label: "Nominal size", value: "DN 15-200" },
      { label: "Pressure rating", value: "PN 16-40" },
      { label: "Actuation", value: "Pneumatic" },
      { label: "Body material", value: "Carbon or stainless steel" },
    ],
    features: [
      "Stable modulating performance",
      "Configurable trim and actuator options",
      "Application-specific sizing support",
    ],
  },
  {
    slug: "electric-butterfly-control-valve",
    name: "Electric Butterfly Control Valve",
    brand: "Arcadia",
    category: "Control Valves",
    summary:
      "Compact quarter-turn control for utility and process lines where reliable modulation matters.",
    image: "/images/products/actuated-control-valves.jpg",
    imageAlt: "Blue industrial control valves with pneumatic and electric actuators",
    imageFit: "contain",
    industries: ["Water & Wastewater", "Chemical", "Power & Energy"],
    specifications: [
      { label: "Nominal size", value: "DN 50-300" },
      { label: "Pressure rating", value: "PN 10-25" },
      { label: "Actuation", value: "Electric" },
      { label: "Body material", value: "Ductile iron or stainless steel" },
    ],
    features: [
      "Space-saving quarter-turn design",
      "Electric actuator options",
      "Suitable for utility and process duties",
    ],
  },
  {
    slug: "thermostatic-steam-trap",
    name: "Thermostatic Steam Trap",
    brand: "Fluxon",
    category: "Steam Traps",
    summary:
      "A condensate removal solution designed to support efficient heat transfer and dependable steam systems.",
    image: "/images/products/steam-trap-cutaway.jpg",
    imageAlt: "Cutaway illustration showing a float mechanism inside a steam trap",
    imageFit: "contain",
    industries: ["Food & Beverage", "Pharmaceutical", "Textiles"],
    specifications: [
      { label: "Connection", value: "Threaded or flanged" },
      { label: "Pressure rating", value: "PN 16-40" },
      { label: "Maximum temperature", value: "Up to 300 C" },
      { label: "Body material", value: "Carbon steel or stainless steel" },
    ],
    features: [
      "Automatic condensate discharge",
      "Thermostatic operation",
      "Serviceable internal components",
    ],
  },
  {
    slug: "float-thermostatic-steam-trap",
    name: "Float and Thermostatic Steam Trap",
    brand: "Norden",
    category: "Steam Traps",
    summary:
      "Continuous condensate discharge for heat exchangers and process equipment operating under variable loads.",
    image: "/images/products/steam-trap-cutaway.jpg",
    imageAlt: "Cutaway illustration showing a float mechanism inside a steam trap",
    imageFit: "contain",
    industries: ["Food & Beverage", "Chemical", "Textiles"],
    specifications: [
      { label: "Connection", value: "Flanged" },
      { label: "Pressure rating", value: "PN 16-40" },
      { label: "Maximum temperature", value: "Up to 250 C" },
      { label: "Body material", value: "Cast steel" },
    ],
    features: [
      "Continuous condensate handling",
      "Air venting during start-up",
      "Designed for variable process loads",
    ],
  },
  {
    slug: "spring-loaded-safety-valve",
    name: "Spring-Loaded Safety Valve",
    brand: "Arcadia",
    category: "Safety Valves",
    summary:
      "Pressure protection for steam, gas and liquid services, configured to suit the application.",
    image: "/images/products/safety-valve-cutaway.jpg",
    imageAlt: "Cutaway illustration of a spring-loaded blue safety valve",
    imageFit: "contain",
    industries: ["Power & Energy", "Chemical", "Oil & Gas"],
    specifications: [
      { label: "Nominal size", value: "DN 15-150" },
      { label: "Pressure setting", value: "Application specific" },
      { label: "Service", value: "Steam, gas or liquid" },
      { label: "Body material", value: "Carbon or stainless steel" },
    ],
    features: [
      "Adjustable pressure setting",
      "Multiple trim and material options",
      "Selection support for process conditions",
    ],
  },
  {
    slug: "swing-check-valve",
    name: "Swing Check Valve",
    brand: "Norden",
    category: "Check Valves",
    summary:
      "A non-return valve for protecting pumps and process equipment from reverse flow.",
    image: "/images/products/industrial-pumps.jpg",
    imageAlt: "Industrial pumps connected to large process pipes",
    industries: ["Water & Wastewater", "Power & Energy", "Oil & Gas"],
    specifications: [
      { label: "Nominal size", value: "DN 25-300" },
      { label: "Pressure rating", value: "PN 10-40" },
      { label: "Connection", value: "Flanged" },
      { label: "Body material", value: "Cast or ductile iron" },
    ],
    features: [
      "Automatic non-return operation",
      "Horizontal or vertical installation options",
      "Robust serviceable construction",
    ],
  },
  {
    slug: "y-pattern-strainer",
    name: "Y-Pattern Strainer",
    brand: "Fluxon",
    category: "Strainers",
    summary:
      "Pipeline debris protection for downstream valves, pumps and instrumentation.",
    image: "/images/products/strainer-cutaway.jpg",
    imageAlt: "Cutaway illustration of an industrial strainer and screen",
    imageFit: "contain",
    galleryImages: [
      {
        src: "/images/products/y-strainer-cutaway.jpg",
        alt: "Cutaway illustration of a blue Y-pattern strainer with a mesh screen",
      },
    ],
    industries: ["Chemical", "Food & Beverage", "Water & Wastewater"],
    specifications: [
      { label: "Nominal size", value: "DN 15-250" },
      { label: "Pressure rating", value: "PN 16-40" },
      { label: "Screen", value: "Stainless steel" },
      { label: "Body material", value: "Carbon or stainless steel" },
    ],
    features: [
      "Replaceable screen element",
      "Blow-down connection option",
      "Compact inline installation",
    ],
  },
  {
    slug: "digital-valve-positioner",
    name: "Digital Valve Positioner",
    brand: "Arcadia",
    category: "Positioners",
    summary:
      "Digital position control with configuration and feedback options for pneumatic actuators.",
    image: "/images/products/pressure-gauges.jpg",
    imageAlt: "Industrial pressure gauges mounted on process equipment",
    industries: ["Chemical", "Pharmaceutical", "Power & Energy"],
    specifications: [
      { label: "Input signal", value: "4-20 mA" },
      { label: "Communication", value: "HART option" },
      { label: "Actuator", value: "Pneumatic" },
      { label: "Enclosure", value: "Weatherproof options" },
    ],
    features: [
      "Automatic calibration",
      "Local status and diagnostics",
      "Configurable mounting options",
    ],
  },
  {
    slug: "full-port-ball-valve",
    name: "Full-Port Ball Valve",
    brand: "Quantum India Engineering",
    category: "Isolation Valves",
    summary:
      "Quarter-turn isolation for process and utility service with a full-bore flow path.",
    image: "/images/products/globe-valve-cutaway.jpg",
    imageAlt: "Cutaway illustration of a blue handwheel-operated globe valve",
    imageFit: "contain",
    industries: ["Oil & Gas", "Chemical", "Water & Wastewater"],
    specifications: [
      { label: "Nominal size", value: "DN 15-200" },
      { label: "Pressure rating", value: "Class 150-300" },
      { label: "Connection", value: "Flanged or threaded" },
      { label: "Body material", value: "Carbon or stainless steel" },
    ],
    features: [
      "Full-port configuration",
      "Manual and actuated options",
      "Soft or metal seat variants",
    ],
  },
  {
    slug: "manual-butterfly-isolation-valve",
    name: "Manual Butterfly Isolation Valve",
    brand: "Quantum India Engineering",
    category: "Butterfly Valves",
    summary:
      "A compact quarter-turn isolation option for water and utility process lines.",
    image: "/images/products/industrial-machine-valves.jpg",
    imageAlt: "Red handwheel valves installed on industrial piping",
    industries: ["Water & Wastewater", "Power & Energy"],
    specifications: [
      { label: "Nominal size", value: "DN 50-400" },
      { label: "Pressure rating", value: "PN 10-16" },
      { label: "Operation", value: "Lever or gear operator" },
      { label: "Body material", value: "Ductile iron or stainless steel" },
    ],
    features: [
      "Compact wafer or lug body options",
      "Manual quarter-turn operation",
      "Replaceable seat options",
    ],
  },
];

export const productCategories = [
  "Control Valves",
  "Steam Traps",
  "Safety Valves",
  "Check Valves",
  "Strainers",
  "Positioners",
  "Isolation Valves",
  "Butterfly Valves",
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
