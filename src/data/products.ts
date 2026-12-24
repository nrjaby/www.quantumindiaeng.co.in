import { withPublicBasePath } from "@/lib/public-path";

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

const specifications = (
  ...rows: [label: string, value: string][]
): ProductSpecification[] =>
  rows.map(([label, value]) => ({ label, value }));

const categoryImages: Record<
  string,
  Pick<Product, "image" | "imageAlt" | "imageFit">
> = {
  "Check Valves": {
    image: withPublicBasePath("/images/products/industrial-pumps.jpg"),
    imageAlt: "Industrial pumps connected to large process pipes",
    imageFit: "contain",
  },
  "Control Valves": {
    image: withPublicBasePath("/images/products/pneumatic-control-valve-cutaway.jpg"),
    imageAlt: "Cutaway illustration of a pneumatic control valve",
    imageFit: "contain",
  },
  "Globe Valves": {
    image: withPublicBasePath("/images/products/globe-valve-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an industrial globe valve",
    imageFit: "contain",
  },
  Positioners: {
    image: withPublicBasePath("/images/products/actuated-control-valves.jpg"),
    imageAlt: "Industrial control valves with pneumatic actuators",
    imageFit: "contain",
  },
  "Pressure Reducing Valves": {
    image: withPublicBasePath("/images/products/pneumatic-control-valve-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an industrial control valve",
    imageFit: "contain",
  },
  "Safety Valves": {
    image: withPublicBasePath("/images/products/safety-valve-cutaway.jpg"),
    imageAlt: "Cutaway illustration of a spring-loaded safety valve",
    imageFit: "contain",
  },
  "Smart Positioners": {
    image: withPublicBasePath("/images/products/actuated-control-valve-cutaway.jpg"),
    imageAlt: "Cutaway illustration of a control valve and actuator",
    imageFit: "contain",
  },
  "Steam Traps": {
    image: withPublicBasePath("/images/products/steam-trap-cutaway.jpg"),
    imageAlt: "Cutaway illustration showing a mechanism inside a steam trap",
    imageFit: "contain",
  },
  Strainers: {
    image: withPublicBasePath("/images/products/y-strainer-cutaway.jpg"),
    imageAlt: "Cutaway illustration of a Y-pattern strainer and screen",
    imageFit: "contain",
  },
};

const productImages: Record<
  string,
  Pick<Product, "image" | "imageAlt" | "imageFit">
> = {
  "ari-ari-checko-d": {
    image: withPublicBasePath("/images/products/ari-checko-d-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI-CHECKO D wafer check valve",
    imageFit: "contain",
  },
  "ari-ari-checko-v": {
    image: withPublicBasePath("/images/products/ari-checko-v-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI-CHECKO V non-return valve",
    imageFit: "contain",
  },
  "ari-ari-faba-plus-ansi": {
    image: withPublicBasePath(
      "/images/products/ari-faba-plus-ansi-cutaway.jpg",
    ),
    imageAlt: "Cutaway illustration of an ARI-FABA Plus ANSI globe valve",
    imageFit: "contain",
  },
  "ari-ari-stevi-pro-470-471-ansi": {
    image: withPublicBasePath(
      "/images/products/ari-stevi-pro-470-471-ansi-cutaway.jpg",
    ),
    imageAlt: "Cutaway illustration of an ARI-STEVI Pro 470-471 ANSI control valve",
    imageFit: "contain",
  },
  "ari-ari-stevi-smart-440-441": {
    image: withPublicBasePath(
      "/images/products/ari-stevi-smart-440-441-cutaway.jpg",
    ),
    imageAlt: "Cutaway illustration of an ARI-STEVI Smart 440-441 control valve",
    imageFit: "contain",
  },
  "ari-ari-stevi-smart-450-451": {
    image: withPublicBasePath(
      "/images/products/ari-stevi-smart-450-451.jpg",
    ),
    imageAlt: "ARI-STEVI Smart 450-451 control valves with electric and pneumatic actuators",
    imageFit: "contain",
  },
  "ari-ari-stevi-vario-448-449": {
    image: withPublicBasePath(
      "/images/products/ari-stevi-vario-448-449-cutaway.jpg",
    ),
    imageAlt: "Cutaway illustration of an ARI-STEVI Vario 448-449 control valve",
    imageFit: "contain",
  },
  "ari-ari-preso": {
    image: withPublicBasePath("/images/products/ari-preso-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI-Preso pressure reducing valve",
    imageFit: "contain",
  },
  "ari-ari-predu": {
    image: withPublicBasePath("/images/products/ari-predu.webp"),
    imageAlt: "ARI-PREDU pressure reducing valve",
    imageFit: "contain",
  },
  "ari-cona-td": {
    image: withPublicBasePath("/images/products/ari-cona-td-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI CONA TD thermodynamic steam trap",
    imageFit: "contain",
  },
  "ari-cona-s": {
    image: withPublicBasePath("/images/products/ari-cona-s-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI CONA S steam trap",
    imageFit: "contain",
  },
  "ari-con-lift": {
    image: withPublicBasePath("/images/products/ari-con-lift.webp"),
    imageAlt: "ARI CON-LIFT mechanical condensate pump",
    imageFit: "contain",
  },
  "ari-cona-b": {
    image: withPublicBasePath("/images/products/ari-cona-b.webp"),
    imageAlt: "ARI CONA B bimetallic steam trap",
    imageFit: "contain",
  },
  "ari-cona-p": {
    image: withPublicBasePath("/images/products/ari-cona-p.webp"),
    imageAlt: "ARI CONA P pump trap",
    imageFit: "contain",
  },
  "ari-safe-901902": {
    image: withPublicBasePath("/images/products/ari-safe-901902-cutaway.jpg"),
    imageAlt: "Cutaway illustration of an ARI SAFE 901902 safety valve",
    imageFit: "contain",
  },
  "ari-y-type-strainer-23-050": {
    image: withPublicBasePath(
      "/images/products/ari-y-type-strainer-23-050-cutaway.jpg",
    ),
    imageAlt: "Cutaway illustration of an ARI Y-Type Strainer 23.050",
    imageFit: "contain",
  },
  "rotex-rtx-3-prime": {
    image: withPublicBasePath("/images/products/rotex-rtx-3-prime.webp"),
    imageAlt: "Rotex RTX 3 Prime smart valve positioner",
    imageFit: "contain",
  },
  "rotex-rtx-1000-e-l-exd-ptr-explosion-proof": {
    image: withPublicBasePath(
      "/images/products/rotex-rtx-1000-e-l-exd-ptr-explosion-proof.webp",
    ),
    imageAlt: "Rotex RTX 1000 E-L EXD PTR explosion-proof valve positioner",
    imageFit: "contain",
  },
  "rotex-rtx-1000-l-weather-proof": {
    image: withPublicBasePath(
      "/images/products/rotex-rtx-1000-l-weather-proof.webp",
    ),
    imageAlt: "Rotex RTX 1000 L weather-proof valve positioner",
    imageFit: "contain",
  },
  "rotex-rtx-1000-r-weather-proof": {
    image: withPublicBasePath(
      "/images/products/rotex-rtx-1000-r-weather-proof.webp",
    ),
    imageAlt: "Rotex RTX 1000 R weather-proof valve positioner",
    imageFit: "contain",
  },
  "rotex-rtx-1200-l-exd-ptr-weather-proof": {
    image: withPublicBasePath(
      "/images/products/rotex-rtx-1200-l-exd-ptr-weather-proof.webp",
    ),
    imageAlt: "Rotex RTX 1200 L EXD PTR weather-proof valve positioner",
    imageFit: "contain",
  },
  "rotex-rtx-9-ultra": {
    image: withPublicBasePath("/images/products/rotex-rtx-9-ultra.webp"),
    imageAlt: "Rotex RTX 9 Ultra smart valve positioner",
    imageFit: "contain",
  },
};

const catalogueProducts: Omit<
  Product,
  "image" | "imageAlt" | "imageFit"
>[] = [
  {
    slug: "ari-ari-checko-d",
    name: "ARI-CHECKO D",
    brand: "ARI Armaturen",
    category: "Check Valves",
    summary:
      "A compact wafer-style check valve that prevents reverse flow and helps protect pumps and equipment.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Disc check valve, wafer / clamping version"],
      ["Nominal size", "DN15–200"],
      ["Pressure rating", "PN6 – PN40"],
      ["Body & trim", "Stainless steel"],
      ["Installation", "Clamped between flanges (wafer)"],
      ["Set pressure", "Approx. 0.1 bar"],
    ),
    features: [
      "Compact wafer body fits between standard flanges",
      "Spring-loaded disc supports fast, quiet closing",
      "Stainless internals provide corrosion resistance",
      "Suitable for installation in any orientation",
    ],
  },
  {
    slug: "ari-ari-checko-v",
    name: "ARI-CHECKO V",
    brand: "ARI Armaturen",
    category: "Check Valves",
    summary:
      "A non-return valve available in straight-through, angle and Y-pattern forms to prevent backflow.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Check valve, straight-through / angle / Y-pattern"],
      ["Nominal size", "DN15–500"],
      ["Pressure rating", "PN6 – PN40"],
      ["Body material", "Grey cast iron, SG iron, cast steel, stainless steel"],
      ["End connection", "Flanged or butt-weld"],
      ["Sealing", "Metallic (PTFE soft-seal optional)"],
    ),
    features: [
      "Solid stainless-steel plug and seat",
      "Stainless resetting spring for reliable closing",
      "Guided plug and disc",
      "Leakage class C (metallic) or A (soft seal) per DIN EN 12266-1",
      "Type-tested to EN ISO 15848-1 / TA-Luft",
    ],
  },
  {
    slug: "ari-ari-stevi-smart-440-441",
    name: "ARI-STEVI Smart 440-441",
    brand: "ARI Armaturen",
    category: "Control Valves",
    summary:
      "A two-way control valve for modulating flow, pressure and temperature in process lines.",
    industries: ["Power & Energy", "Pharmaceutical"],
    specifications: specifications(
      ["Type", "Control valve, straight-through (2-way)"],
      ["Nominal size", "DN15–250"],
      ["Pressure rating", "PN16 / PN25 / PN40"],
      ["Body material", "Cast iron, SG iron, cast steel, stainless steel"],
      ["Temperature range", "-60 °C to +450 °C"],
      ["Actuator", "Pneumatic or electric (fail-safe optional)"],
    ),
    features: [
      "Pneumatic, electric or fail-safe actuator options",
      "Stem protected by bellows with maintenance-free O-ring",
      "Stem-sealing options for temperatures up to 450 °C",
      "Explosion-proof actuator version available",
    ],
  },
  {
    slug: "ari-ari-stevi-smart-450-451",
    name: "ARI-STEVI Smart 450-451",
    brand: "ARI Armaturen",
    category: "Control Valves",
    summary:
      "A three-way mixing or diverting control valve for modulating process flow.",
    industries: ["Power & Energy", "Pharmaceutical"],
    specifications: specifications(
      ["Type", "Control valve, 3-way (mixing / diverting)"],
      ["Nominal size", "DN15–150"],
      ["Pressure rating", "PN16 / PN25 / PN40"],
      ["Body material", "Cast iron, SG iron, cast steel, stainless steel"],
      ["Temperature range", "-60 °C to +450 °C"],
      ["Actuator", "Pneumatic or electric"],
    ),
    features: [
      "Mixing or diverting service in one valve body",
      "Optional screwed seat ring",
      "Stem protected by bellows",
      "Explosion-proof actuator version available",
    ],
  },
  {
    slug: "ari-ari-stevi-pro-470-471-ansi",
    name: "ARI-STEVI Pro 470-471 ANSI",
    brand: "ARI Armaturen",
    category: "Control Valves",
    summary:
      "A pneumatic control valve for precise modulation of flow, pressure and temperature.",
    industries: ["Power & Energy", "Pharmaceutical"],
    specifications: specifications(
      ["Type", "Control valve, straight-through, blow-out-proof stem"],
      ["Nominal size", 'DN25–200 / NPS 1"–8"'],
      ["Pressure rating", "ANSI 150 / ANSI 300"],
      ["Body material", "Cast steel (SA216 WCB)"],
      ["Temperature range", "-29 °C to +425 °C"],
      ["End connection", "Flanged or butt-weld"],
    ),
    features: [
      "Shaft-guided plug and blow-out-protected stem",
      "Screwed, replaceable seat ring",
      "Pneumatic or electric actuator options",
      "Explosion-proof actuator version available",
    ],
  },
  {
    slug: "ari-ari-stevi-vario-448-449",
    name: "ARI-STEVI Vario 448-449",
    brand: "ARI Armaturen",
    category: "Control Valves",
    summary:
      "A control valve with a replaceable seat for stable flow regulation in process applications.",
    industries: ["Power & Energy", "Pharmaceutical"],
    specifications: specifications(
      ["Type", "Control valve, straight-through, screwed seat ring"],
      ["Nominal size", 'DN15–100 / NPS ½"–4"'],
      ["Pressure rating", "ANSI 150"],
      ["Body material", "Cast steel (SA216 WCB) / stainless (SA351 CF8M)"],
      ["Temperature range", "-29 °C to +425 °C"],
      ["Actuator", "Pneumatic or electric"],
    ),
    features: [
      "Replaceable seat with reducible Kvs values",
      "Optional perforated plug for noise reduction",
      "Shaft-guided plug for stable control",
      "Compact body with rotatable bonnet traverse",
      "Energy-efficient BLDC electric actuator option",
    ],
  },
  {
    slug: "ari-ari-faba-plus-ansi",
    name: "ARI-FABA Plus ANSI",
    brand: "ARI Armaturen",
    category: "Globe Valves",
    summary:
      "A bellows-sealed globe valve for shut-off and throttling in steam, water and process media.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Stop (globe) valve, bellows-sealed"],
      ["Nominal size", "DN15–250"],
      ["Pressure rating", "PN16 / PN25 (drilled ANSI 150)"],
      ["Body material", "SG iron (EN-JS1049)"],
      ["End connection", "Flanged"],
      ["Stem sealing", "Double-wall stainless bellows + graphite gland"],
    ),
    features: [
      "Maintenance-free double-wall bellows seal",
      "Secondary safety gland packing as standard",
      "Hardened stainless plug and seat with metallic sealing",
      "Non-rising handwheel with position indicator",
      "Type-tested to EN ISO 15848-1 / TA-Luft",
    ],
  },
  {
    slug: "rotex-rtx-1000-e-l-exd-ptr-explosion-proof",
    name: "RTX 1000 E-L EXD PTR (Explosion Proof)",
    brand: "Rotex",
    category: "Positioners",
    summary:
      "An electro-pneumatic positioner with transmitter feedback for repeatable actuator positioning.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Electro-pneumatic positioner with position transmitter"],
      ["Input signal", "4–20 mA"],
      ["Feedback", "4–20 mA position transmitter (PTR)"],
      ["Action", "Single / double acting, linear"],
      ["Enclosure", "Aluminium alloy, IP66, Ex d (flameproof)"],
      ["Certification", "Explosion-proof, intrinsically safe, SIL, CuTR"],
    ),
    features: [
      "Built-in 4–20 mA position feedback transmitter",
      "Flameproof (Ex d) enclosure for hazardous areas",
      "Low air consumption and stainless internals",
      "Long-life Rotex polymer diaphragm",
      "Fail-safe operation on air supply failure",
    ],
  },
  {
    slug: "rotex-rtx-1000-l-weather-proof",
    name: "RTX 1000 L (Weather Proof)",
    brand: "Rotex",
    category: "Positioners",
    summary:
      "An electro-pneumatic positioner for accurate, repeatable control of linear actuators.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Electro-pneumatic valve positioner"],
      ["Input signal", "4–20 mA"],
      ["Action", "Single / double acting, linear"],
      ["Technology", "Flapper-nozzle with poppet relay"],
      ["Enclosure", "Aluminium alloy, IP66"],
      ["Certification", "Explosion-proof, SIL, CuTR"],
    ),
    features: [
      "Low air consumption via metal spool and poppet",
      "Stainless-steel internal moving parts",
      "Long-life Rotex polymer diaphragm",
      "High-temperature E/P coil",
      "Fail-safe operation on air supply failure",
    ],
  },
  {
    slug: "rotex-rtx-1000-r-weather-proof",
    name: "RTX 1000 R (Weather Proof)",
    brand: "Rotex",
    category: "Positioners",
    summary:
      "An electro-pneumatic positioner designed for precise control of rotary actuators.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Electro-pneumatic valve positioner, rotary"],
      ["Input signal", "4–20 mA"],
      ["Action", "Single / double acting, rotary"],
      ["Technology", "Flapper-nozzle with poppet relay"],
      ["Enclosure", "Aluminium alloy, IP66"],
      ["Certification", "Explosion-proof, SIL, CuTR"],
    ),
    features: [
      "Optimised for rotary (part-turn) actuators",
      "Low air consumption via metal spool and poppet",
      "Stainless-steel internal moving parts",
      "Long-life Rotex polymer diaphragm",
      "Fail-safe operation on air supply failure",
    ],
  },
  {
    slug: "rotex-rtx-1200-l-exd-ptr-weather-proof",
    name: "RTX 1200 L + EXD PTR (Weather Proof)",
    brand: "Rotex",
    category: "Positioners",
    summary:
      "A pneumatic positioner with transmitter feedback for accurate linear actuator positioning.",
    industries: ["Power & Energy"],
    specifications: specifications(
      ["Type", "Pneumatic valve positioner with position transmitter"],
      ["Input signal", "0.2–1.0 bar (3–15 psi)"],
      ["Feedback", "4–20 mA position transmitter (PTR)"],
      ["Action", "Single / double acting, linear"],
      ["Enclosure", "Aluminium alloy, IP66, Ex d (flameproof)"],
      ["Certification", "Explosion-proof, SIL, CuTR"],
    ),
    features: [
      "Direct pneumatic signal input (3–15 psi)",
      "Built-in position feedback transmitter",
      "Flameproof (Ex d) enclosure",
      "Low air consumption and stainless internals",
      "Fail-safe operation on air supply failure",
    ],
  },
  {
    slug: "ari-ari-predu",
    name: "ARI-PREDU",
    brand: "ARI Armaturen",
    category: "Pressure Reducing Valves",
    summary:
      "A diaphragm-actuated pressure reducing valve for stable downstream steam, water and gas pressure.",
    industries: ["Power & Energy", "Pharmaceutical", "Food & Beverage"],
    specifications: specifications(
      ["Type", "Pressure-reducing valve, diaphragm actuator (DMA)"],
      ["Nominal size", 'NPS 1"–6"'],
      ["Pressure rating", "ANSI 150 / ANSI 300"],
      ["Body material", "Cast steel (SA216 WCB)"],
      ["Downstream range", "0.2 – 16 barg"],
      ["End connection", "Flanged, straight-through"],
    ),
    features: [
      "Pressure-balanced via stainless-steel bellows",
      "Five actuator and three spring sizes for pressure ranges",
      "Compact, pillar-free construction",
      "Optional flow divider for noise reduction",
      "Optional PTFE soft-seal plug",
    ],
  },
  {
    slug: "ari-ari-preso",
    name: "ARI-Preso",
    brand: "ARI Armaturen",
    category: "Pressure Reducing Valves",
    summary:
      "A self-acting, spring-loaded valve for regulating outlet pressure without external power.",
    industries: ["Power & Energy", "Pharmaceutical", "Food & Beverage"],
    specifications: specifications(
      ["Type", "Pressure-reducing valve, spring-loaded, self-acting"],
      ["Nominal size", "DN15–100"],
      ["Pressure rating", "PN16"],
      ["Body material", "Grey cast iron, SG iron, cast steel, stainless steel"],
      ["Outlet ranges", "0.5–1.5 / 1.0–3.0 / 2.0–5.0 / 4.0–10.0 bar"],
      ["Leakage rate", "Class IV per DIN EN 1349"],
    ),
    features: [
      "Self-acting with no external power or air required",
      "Standard stainless-steel bellows seal",
      "Compact, maintenance-free design",
      "Simple set-point adjustment",
      "Proportional flow characteristic",
    ],
  },
  {
    slug: "ari-safe-901902",
    name: "SAFE 901902",
    brand: "ARI Armaturen",
    category: "Safety Valves",
    summary:
      "A certified spring-loaded safety valve for overpressure protection of boilers, vessels and systems.",
    industries: ["Power & Energy", "Petrochemical"],
    specifications: specifications(
      ["Type", "Safety relief valve, spring-loaded, semi-nozzle"],
      ["Nominal size", '1"x2" – 6"x10"'],
      ["Pressure rating", "ANSI 150 / ANSI 300"],
      ["Body material", "Cast steel (SA216 WCB) / stainless (SA351 CF8M)"],
      ["Temperature range", "-75 °F to +800 °F"],
      ["Approval", "ASME Code Sec. XIII, UV / NB stamp"],
    ),
    features: [
      "Type-approved to ASME Code Section XIII (UV/NB stamp)",
      "For gases, vapours and liquids",
      "Wear-resistant seat and disc with precision guidance",
      "Optional soft-seal disc and metal / EPDM bellows",
      "Sizing per API 520",
    ],
  },
  {
    slug: "rotex-rtx-3-prime",
    name: "RTX - 3 PRIME",
    brand: "Rotex",
    category: "Smart Positioners",
    summary:
      "A smart digital positioner with HART option, auto-calibration and diagnostics for precise valve control.",
    industries: ["Petrochemical", "Power & Energy"],
    specifications: specifications(
      ["Type", "Smart (digital) valve positioner"],
      ["Input signal", "4–20 mA (HART option)"],
      ["Operation", "Servo, with LCD display & local buttons"],
      ["Action", "Single / double acting, rotary or linear"],
      ["Enclosure", "Aluminium alloy / SS, IP66"],
      ["Certification", "Explosion-proof, intrinsically safe, ATEX/IECEx, SIL"],
    ),
    features: [
      "Auto-calibration using on-board LCD and buttons",
      "Digital diagnostics and alerts",
      "Partial-stroke test capability",
      "Low air consumption with no dead zone",
      "Remote-mounting option",
    ],
  },
  {
    slug: "rotex-rtx-9-ultra",
    name: "Rtx-9-ultra",
    brand: "Rotex",
    category: "Smart Positioners",
    summary:
      "A smart digital positioner with HART 7, valve diagnostics and partial-stroke testing.",
    industries: ["Petrochemical", "Power & Energy"],
    specifications: specifications(
      ["Type", "Smart (digital) positioner, advanced diagnostics"],
      ["Input signal", "4–20 mA / HART 7"],
      ["Operation", "Servo, with LCD display & local buttons"],
      ["Action", "Single / double acting, rotary or linear"],
      ["Enclosure", "Aluminium alloy / SS, IP66"],
      ["Certification", "Explosion-proof, intrinsically safe, ATEX/IECEx, SIL"],
    ),
    features: [
      "Online and offline valve diagnostics",
      "Partial-stroke testing (PST) for safety valves",
      "Built-in pressure sensors",
      "HART 7 communication",
      "Natural-gas capability and remote mounting",
    ],
  },
  {
    slug: "ari-con-lift",
    name: "CON-LIFT",
    brand: "ARI Armaturen",
    category: "Steam Traps",
    summary:
      "A mechanical condensate pump that removes condensate without electricity to help avoid water-logging.",
    industries: ["Power & Energy", "Food & Beverage", "Sugar & Distillery"],
    specifications: specifications(
      ["Type", "Mechanical condensate pump (float-operated)"],
      ["Nominal size", "DN25–80"],
      ["Pressure rating", "PN16"],
      ["Max. operating pressure (PS)", "Up to 14 barg"],
      ["Temperature range (TS)", "-60 °C to +200 °C"],
      ["Body material", "Temperature steel / stainless / SG iron"],
    ),
    features: [
      "Pumps condensate without electricity",
      "Displacement 16.5–20 litres",
      "Stainless internals with Inconel X-750 springs",
      "No leakage from moving external parts",
      "For Group-2 fluids, density 0.85–1.15 kg/dm³",
    ],
  },
  {
    slug: "ari-cona-b",
    name: "CONA B",
    brand: "ARI Armaturen",
    category: "Steam Traps",
    summary:
      "A bimetallic thermostatic steam trap for automatic condensate discharge and air venting.",
    industries: ["Power & Energy", "Food & Beverage", "Sugar & Distillery"],
    specifications: specifications(
      ["Type", "Bimetallic (thermostatic) steam trap"],
      ["Nominal size", 'DN15–50 / ½"–2"'],
      ["Pressure rating", "PN40"],
      ["Max. operating pressure (PS)", "Up to 32 barg"],
      ["Max. inlet temperature (TS)", "Up to 400 °C"],
      ["End connection", "Flanged / screwed / socket-weld / butt-weld"],
    ),
    features: [
      "Robust, water-hammer-resistant bimetallic controller",
      "Automatic air venting at start-up and during operation",
      "Integrated check valve and strainer",
      "Adjustable condensate sub-cooling",
      "Installs in any position except cap-down",
    ],
  },
  {
    slug: "ari-cona-p",
    name: "CONA P",
    brand: "ARI Armaturen",
    category: "Steam Traps",
    summary:
      "A float-operated pump trap that returns condensate using steam or compressed air, without electricity.",
    industries: ["Power & Energy", "Food & Beverage", "Sugar & Distillery"],
    specifications: specifications(
      ["Type", "Float-operated pump trap (no electricity)"],
      ["Nominal size", '1½" (DN25 / 40 / 50)'],
      ["Pressure rating", "PN16"],
      ["Max. operating pressure (PS)", "13 barg"],
      ["Temperature range (TS)", "-10 °C to +200 °C"],
      ["Body material", "SG iron (EN-JS1049)"],
    ),
    features: [
      "Pumps condensate using steam or air",
      "Adapts automatically to level and pressure conditions",
      "Stainless internals with Inconel X-750 springs",
      "Serviceable without disturbing pipework",
      "For Group-2 fluids, density 0.85–1.15 kg/dm³",
    ],
  },
  {
    slug: "ari-cona-s",
    name: "CONA S",
    brand: "ARI Armaturen",
    category: "Steam Traps",
    summary:
      "A ball-float steam trap for continuous condensate discharge and automatic air venting.",
    industries: ["Power & Energy", "Food & Beverage", "Sugar & Distillery"],
    specifications: specifications(
      ["Type", "Ball-float steam trap with level control"],
      ["Nominal size", 'DN15–100 / ½"–4"'],
      ["Pressure rating", "PN16 / PN40"],
      ["Max. operating pressure (PS)", "Up to 32 barg"],
      ["Max. inlet temperature (TS)", "Up to 300 °C"],
      ["End connection", "Flanged / screwed / socket-weld / butt-weld"],
    ),
    features: [
      "Continuous, back-pressure-free condensate discharge",
      "Integrated automatic air venting",
      "Robust and resistant to water-hammer",
      "Built-in non-return protection",
      "Internal strainer",
    ],
  },
  {
    slug: "ari-cona-td",
    name: "CONA TD",
    brand: "ARI Armaturen",
    category: "Steam Traps",
    summary:
      "A thermodynamic steam trap with a single-disc mechanism for dependable condensate removal.",
    industries: ["Power & Energy", "Food & Beverage", "Sugar & Distillery"],
    specifications: specifications(
      ["Type", "Thermodynamic steam trap"],
      ["Nominal size", 'DN15–25 / ½"–1"'],
      ["Pressure rating", "PN40"],
      ["Max. operating pressure (PS)", "Up to 32 barg"],
      ["Max. inlet temperature (TS)", "Up to 400 °C"],
      ["End connection", "Flanged / screwed / socket-weld / butt-weld"],
    ),
    features: [
      "Simple, robust single-disc operation",
      "Heat chamber buffers against weather effects",
      "Integrated non-return protection and strainer",
      "Replaceable controller unit",
      "Gasket-free screwed cap for easier service",
    ],
  },
  {
    slug: "ari-y-type-strainer-23-050",
    name: "Y-Type Strainer 23.050",
    brand: "ARI Armaturen",
    category: "Strainers",
    summary:
      "A Y-pattern strainer that filters pipeline debris to protect downstream valves and equipment.",
    industries: [],
    specifications: specifications(
      ["Type", "Y-pattern strainer"],
      ["Nominal size", "DN15–300"],
      ["Pressure rating", "PN6 – PN40"],
      ["Body material", "Grey cast iron, SG iron, cast steel, stainless steel"],
      ["Screen", "Stainless steel, 1 mm standard / 0.25 mm fine"],
      ["End connection", "Flanged or butt-weld"],
    ),
    features: [
      "Stainless-steel screen and supporting basket",
      "Reinforced screen ring from DN50",
      "Supporting basket fitted from DN150",
      "Protects pumps, valves and meters from debris",
      "Type-tested to EN ISO 15848-1 / TA-Luft",
    ],
  },
];

export const products: Product[] = catalogueProducts.map((product) => ({
  ...product,
  ...categoryImages[product.category],
  ...productImages[product.slug],
}));

export const productCategories = [
  "Check Valves",
  "Control Valves",
  "Globe Valves",
  "Positioners",
  "Pressure Reducing Valves",
  "Safety Valves",
  "Smart Positioners",
  "Steam Traps",
  "Strainers",
];

export const productBrands = ["ARI Armaturen", "Rotex"];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductCategoryHref(category: string) {
  return `/products?category=${encodeURIComponent(category)}#top`;
}

export function getProductBrandHref(brand: string) {
  return `/products?brand=${encodeURIComponent(brand)}#top`;
}
