"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

const assemblyExamples = [
  {
    label: "Control valve + accessories",
    category: "Pneumatic control valve package",
    title: "Control valve with position feedback and air preparation",
    description:
      "A pneumatic control valve can be specified with position feedback, a solenoid valve and a filter-regulator. Confirm the actuator interface, control signal and instrument-air requirements before finalizing the package.",
    checklist: [
      "Confirm valve, actuator and accessory interfaces.",
      "Define position feedback and solenoid control requirements.",
      "Specify air preparation, tubing and inspection scope.",
    ],
    images: [
      {
        src: withPublicBasePath("/images/products/pneumatic-control-valve-cutaway.jpg"),
        alt: "Illustrative cutaway of a pneumatic control valve",
      },
      {
        src: withPublicBasePath("/images/products/actuated-control-valve-cutaway.jpg"),
        alt: "Illustrative cutaway of a control valve and actuator",
      },
    ],
    productSlugs: ["ari-ari-stevi-smart-440-441"],
  },
  {
    label: "Three-way valve + positioner",
    category: "Modulating control package",
    title: "Three-way control valve with an electro-pneumatic positioner",
    description:
      "A three-way control valve and a separately selected positioner can be combined for mixing or diverting service. Mounting, feedback linkage, air connections and signal compatibility need to be confirmed for the selected actuator.",
    checklist: [
      "Select mixing or diverting duty and valve size.",
      "Match the positioner input and feedback to the control system.",
      "Agree the stroke-test and calibration requirements.",
    ],
    images: [
      {
        src: withPublicBasePath("/images/products/actuated-control-valves.jpg"),
        alt: "Illustrative control valves with pneumatic actuators",
      },
      {
        src: withPublicBasePath("/images/products/actuated-control-valve-cutaway.jpg"),
        alt: "Illustrative control valve and actuator cutaway",
      },
    ],
    productSlugs: [
      "ari-ari-stevi-smart-450-451",
      "rotex-rtx-1000-l-weather-proof",
    ],
  },
  {
    label: "Control valve + positioner",
    category: "Instrumented valve package",
    title: "Control valve with a compatible positioner",
    description:
      "For modulating duties, a compatible positioner can be selected to translate the control signal into actuator movement. The signal type, mounting arrangement and required feedback should be defined for the application.",
    checklist: [
      "Confirm the valve and actuator configuration.",
      "Specify positioner signal, enclosure and certification needs.",
      "Set the required calibration and test documentation.",
    ],
    images: [
      {
        src: withPublicBasePath("/images/products/globe-valve-cutaway.jpg"),
        alt: "Illustrative cutaway of a globe control valve",
      },
      {
        src: withPublicBasePath("/images/products/actuated-control-valves.jpg"),
        alt: "Illustrative valve assemblies with pneumatic actuators",
      },
    ],
    productSlugs: ["ari-ari-stevi-vario-448-449"],
  },
  {
    label: "Steam trap station",
    category: "Condensate management package",
    title: "Ball-float trap with isolation and bypass",
    description:
      "A condensate station can combine a ball-float steam trap with inlet, outlet and bypass isolation, plus an upstream strainer. Confirm the line layout, connection details, operating conditions and maintenance access.",
    checklist: [
      "Confirm condensate load, pressure and connection requirements.",
      "Plan isolation, bypass and strainer placement.",
      "Agree pipework, pressure-test and handover documentation.",
    ],
    images: [
      {
        src: withPublicBasePath("/images/products/steam-trap-cutaway.jpg"),
        alt: "Illustrative cutaway of a ball-float steam trap",
      },
      {
        src: withPublicBasePath("/images/products/y-strainer-cutaway.jpg"),
        alt: "Illustrative cutaway of a Y-pattern strainer",
      },
    ],
    productSlugs: [
      "ari-cona-s",
      "ari-ari-faba-plus-ansi",
      "ari-y-type-strainer-23-050",
    ],
  },
];

export function AssemblyExamples() {
  const [activeIndex, setActiveIndex] = useState(0);
  const example = assemblyExamples[activeIndex];
  const exampleProducts = example.productSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product) => product !== undefined);

  return (
    <section className="bg-paper py-14 sm:py-20">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div className="mb-8 max-w-3xl">
          <span className="eyebrow">Representative packages</span>
          <h2 className="section-title mt-4 text-navy-950">
            Assembly planning for valves, controls and steam systems.
          </h2>
          <p className="mt-4 text-sm leading-7 text-steel-700">
            These examples show how catalogue products may be coordinated into
            a package. Final selection, assembly scope and testing are confirmed
            for each project.
          </p>
        </div>

        <div
          role="group"
          aria-label="Assembly package examples"
          className="mb-7 flex gap-2 overflow-x-auto pb-2"
        >
          {assemblyExamples.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={activeIndex === index}
              className={`min-h-10 shrink-0 border px-4 text-xs font-semibold transition-colors ${
                activeIndex === index
                  ? "border-navy-950 bg-navy-950 text-white"
                  : "border-steel-200 bg-white text-steel-700 hover:border-navy-950"
              }`}
              onClick={() => setActiveIndex(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <article className="grid gap-8 border border-steel-200 bg-white p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
              {example.category}
            </p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-3xl">
              {example.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              {example.description}
            </p>

            <h4 className="mt-7 text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
              Points to confirm
            </h4>
            <ul className="mt-4 space-y-3">
              {example.checklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-steel-700">
                  <Check
                    size={16}
                    className="mt-1 shrink-0 text-orange-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-steel-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                Products in this example
              </h4>
              <div className="mt-3 flex flex-wrap gap-3">
                {exampleProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
                  >
                    {product.name} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="grid content-start gap-3 sm:grid-cols-2">
            {example.images.map((image) => (
              <figure
                key={image.src}
                className="overflow-hidden border border-steel-100 bg-white"
              >
                <div className="relative aspect-[1.2]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-contain p-4"
                  />
                </div>
                <figcaption className="border-t border-steel-100 px-3 py-2 text-xs text-steel-500">
                  Illustrative product image
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
