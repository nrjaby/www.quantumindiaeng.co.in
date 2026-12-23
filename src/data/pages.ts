import { withPublicBasePath } from "@/lib/public-path";

export const services = [
  {
    number: "01",
    id: "system-audit",
    title: "System performance review",
    description:
      "Review operating conditions, equipment behavior and maintenance concerns with an application-focused assessment.",
  },
  {
    number: "02",
    id: "energy-efficiency",
    title: "Energy efficiency assessment",
    description:
      "Identify practical opportunities to reduce losses and improve performance across process utility systems.",
  },
  {
    number: "03",
    id: "product-selection",
    title: "Product selection and sizing",
    description:
      "Compare valve, pump, actuator and instrumentation options against the application's technical requirements.",
  },
  {
    number: "04",
    id: "condensate-recovery",
    title: "Steam and condensate review",
    description:
      "Review condensate removal, trap performance and recovery opportunities to support reliable steam operation.",
  },
  {
    number: "05",
    id: "project-coordination",
    title: "Project coordination",
    description:
      "Keep specifications, documentation and supply schedules aligned from enquiry through delivery.",
  },
  {
    number: "06",
    id: "reliability",
    title: "Reliability support",
    description:
      "Get responsive product guidance and service coordination throughout the equipment lifecycle.",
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
