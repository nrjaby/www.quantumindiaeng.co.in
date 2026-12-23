"use client";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FilterDropdown } from "@/components/products/filter-dropdown";
import {
  productBrands,
  productCategories,
  products,
} from "@/data/products";

type FilterKey =
  | "brand"
  | "category"
  | "productType"
  | "nominalSize"
  | "pressureRating";

type SecondaryFilterKey = Exclude<FilterKey, "brand">;

type CatalogueFilters = Record<FilterKey, string>;

type FilterField = {
  key: SecondaryFilterKey;
  label: string;
  options: string[];
};

const emptyFilters: CatalogueFilters = {
  brand: "",
  category: "",
  productType: "",
  nominalSize: "",
  pressureRating: "",
};

function getSpecification(product: (typeof products)[number], label: string) {
  return product.specifications.find(
    (specification) =>
      specification.label.toLowerCase() === label.toLowerCase(),
  )?.value;
}

function getModelNumber(product: (typeof products)[number]) {
  return product.specifications.find((specification) =>
    /^model(?: number| no\.?)?$/i.test(specification.label),
  )?.value ?? product.name;
}

function getSpecificationOptions(label: string) {
  return Array.from(
    new Set(
      products
        .map((product) => getSpecification(product, label))
        .filter((value): value is string => Boolean(value)),
    ),
  ).sort((first, second) => first.localeCompare(second));
}

const availableBrands = productBrands.filter((brand) =>
  products.some((product) => product.brand === brand),
);
const availableCategories = productCategories.filter((category) =>
  products.some((product) => product.category === category),
);

const brandTabs = [
  { label: "Quantum", value: "Quantum India Engineering" },
  ...availableBrands.map((brand) => ({ label: brand, value: brand })),
].map((brand) => ({
  ...brand,
  count: products.filter((product) => product.brand === brand.value).length,
}));

const filterFields: FilterField[] = [
  { key: "category", label: "Category", options: availableCategories },
  {
    key: "productType",
    label: "Product type",
    options: getSpecificationOptions("Type"),
  },
  {
    key: "nominalSize",
    label: "Nominal size",
    options: getSpecificationOptions("Nominal size"),
  },
  {
    key: "pressureRating",
    label: "Pressure rating",
    options: getSpecificationOptions("Pressure rating"),
  },
];

const allOptionLabels: Record<SecondaryFilterKey, string> = {
  category: "All categories",
  productType: "All product types",
  nominalSize: "All nominal sizes",
  pressureRating: "All pressure ratings",
};

type FilterControlsProps = {
  filters: CatalogueFilters;
  onChange: (key: FilterKey, value: string) => void;
  activeFilterCount: number;
};

function FilterControls({
  filters,
  onChange,
  activeFilterCount,
}: FilterControlsProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-base font-bold text-navy-950">Refine products</h2>
      {filterFields.map((field) => (
        <FilterDropdown
          key={field.key}
          label={field.label}
          value={filters[field.key]}
          placeholder={allOptionLabels[field.key]}
          options={field.options}
          onChange={(value) => onChange(field.key, value)}
        />
      ))}
      {activeFilterCount > 0 && (
        <p className="text-xs text-steel-500" aria-live="polite">
          {activeFilterCount} active{" "}
          {activeFilterCount === 1 ? "filter" : "filters"}
        </p>
      )}
    </div>
  );
}

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<CatalogueFilters>(emptyFilters);
  const [sortBy, setSortBy] = useState("name-asc");

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const requestedBrand = searchParams.get("brand")?.toLowerCase() ?? "";
    const requestedCategory =
      searchParams.get("category")?.toLowerCase() ?? "";

    setFilters((current) => ({
      ...current,
      brand:
        availableBrands.find(
          (item) => item.toLowerCase() === requestedBrand,
        ) ?? "",
      category:
        availableCategories.find(
          (item) => item.toLowerCase() === requestedCategory,
        ) ?? "",
    }));
  }, []);

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length + Number(Boolean(query.trim()));

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matchedProducts = products.filter((product) => {
      const modelNumber = getModelNumber(product);
      const matchesQuery =
        !normalizedQuery ||
        [
          product.name,
          modelNumber,
          product.brand,
          product.category,
          product.summary,
          ...product.specifications.flatMap(({ label, value }) => [
            label,
            value,
          ]),
          ...product.features,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return (
        (!filters.brand || product.brand === filters.brand) &&
        (!filters.category || product.category === filters.category) &&
        (!filters.productType ||
          getSpecification(product, "Type") === filters.productType) &&
        (!filters.nominalSize ||
          getSpecification(product, "Nominal size") === filters.nominalSize) &&
        (!filters.pressureRating ||
          getSpecification(product, "Pressure rating") ===
            filters.pressureRating) &&
        matchesQuery
      );
    });

    return matchedProducts.sort((first, second) => {
      if (sortBy === "name-desc") {
        return second.name.localeCompare(first.name, undefined, {
          sensitivity: "base",
        });
      }
      if (sortBy === "brand") {
        return (
          first.brand.localeCompare(second.brand, undefined, {
            sensitivity: "base",
          }) ||
          first.name.localeCompare(second.name, undefined, {
            sensitivity: "base",
          })
        );
      }
      if (sortBy === "category") {
        return (
          first.category.localeCompare(second.category, undefined, {
            sensitivity: "base",
          }) ||
          first.name.localeCompare(second.name, undefined, {
            sensitivity: "base",
          })
        );
      }
      return first.name.localeCompare(second.name, undefined, {
        sensitivity: "base",
      });
    });
  }, [filters, query, sortBy]);

  function updateFilter(key: FilterKey, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function clearAll() {
    setQuery("");
    setFilters(emptyFilters);
  }

  return (
    <section className="page-gutter bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2
              id="brand-filter-label"
              className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500"
            >
              Browse by brand
            </h2>
            <button
              type="button"
              onClick={clearAll}
              disabled={activeFilterCount === 0}
              className="shrink-0 text-xs font-bold text-orange-600 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-steel-500 disabled:no-underline"
            >
              Clear all
            </button>
          </div>
          <div className="-mx-1 overflow-x-auto overscroll-x-contain px-1 pb-2">
            <div
              role="group"
              aria-labelledby="brand-filter-label"
              className="flex min-w-max gap-2"
            >
              <button
                type="button"
                aria-pressed={!filters.brand}
                onClick={() => updateFilter("brand", "")}
                className={`inline-flex min-h-10 items-center gap-2 border px-4 text-sm font-semibold transition-colors ${
                  !filters.brand
                    ? "border-navy-950 bg-navy-950 text-white"
                    : "border-steel-200 bg-white text-steel-700 hover:border-navy-950 hover:text-navy-950"
                }`}
              >
                All Products
                <span
                  className={
                    !filters.brand ? "text-white/70" : "text-steel-500"
                  }
                >
                  {products.length}
                </span>
              </button>
              {brandTabs.map((brand) => {
                const active = filters.brand === brand.value;

                return (
                  <button
                    key={brand.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFilter("brand", brand.value)}
                    className={`inline-flex min-h-10 items-center gap-2 border px-4 text-sm font-semibold transition-colors ${
                      active
                        ? "border-navy-950 bg-navy-950 text-white"
                        : "border-steel-200 bg-white text-steel-700 hover:border-navy-950 hover:text-navy-950"
                    }`}
                  >
                    {brand.label}
                    <span className={active ? "text-white/70" : "text-steel-500"}>
                      {brand.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
              Search the catalogue
            </span>
            <span className="flex min-h-12 items-center gap-3 border border-steel-200 bg-white px-4 transition-colors focus-within:border-orange-500">
              <Search
                size={18}
                className="shrink-0 text-steel-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, model or specs"
                className="min-w-0 flex-1 bg-transparent text-sm text-navy-950 outline-none placeholder:text-steel-500"
              />
            </span>
          </label>
          <label className="block text-xs font-semibold text-navy-950">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="mt-2 min-h-12 w-full border border-steel-200 bg-white px-3 text-sm font-normal text-navy-950 outline-none focus:border-orange-500 md:w-[210px]"
            >
              <option value="name-asc">Product name: A–Z</option>
              <option value="name-desc">Product name: Z–A</option>
              <option value="brand">Brand</option>
              <option value="category">Category</option>
            </select>
          </label>
        </div>

        <div className="mb-5 flex flex-col gap-2 border-b border-steel-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="text-sm text-steel-700"
            aria-live="polite"
            aria-atomic="true"
          >
            Showing{" "}
            <span className="font-bold text-navy-950">
              {filteredProducts.length}
            </span>{" "}
            of {products.length} products
          </p>
          <p className="text-xs leading-5 text-steel-500">
            Product imagery is illustrative. Catalogue names identify listed
            models or series; confirm specifications and availability for your
            application.
          </p>
        </div>

        <div className="mb-5 lg:hidden">
          <details className="group border border-steel-200 bg-white">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-bold text-navy-950 marker:hidden">
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filters
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-steel-500">
                {activeFilterCount
                  ? `${activeFilterCount} active`
                  : "Category, type & specifications"}
                <ChevronDown
                  size={15}
                  className="shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </summary>
            <div className="border-t border-steel-200 p-4">
              <FilterControls
                filters={filters}
                onChange={updateFilter}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </details>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-9">
          <aside
            aria-label="Product filters"
            className="sticky top-24 hidden border border-steel-200 bg-paper p-5 lg:block"
          >
            <FilterControls
              filters={filters}
              onChange={updateFilter}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          <div className="min-w-0">
            {filteredProducts.length ? (
              <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => {
                  const modelNumber = getModelNumber(product);
                  const productHref = `/products/${product.slug}`;
                  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}&model=${encodeURIComponent(modelNumber)}#enquiry`;

                  return (
                    <article
                      key={product.slug}
                      className="flex min-h-[530px] flex-col overflow-hidden border border-steel-200 bg-white transition-shadow hover:shadow-md"
                    >
                      <Link
                        href={productHref}
                        aria-label={`View details for ${product.name}`}
                        className="group relative block aspect-[1.25] overflow-hidden bg-paper"
                      >
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                          className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                            product.imageFit === "contain"
                              ? "object-contain p-5"
                              : "object-cover"
                          }`}
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.65rem] font-bold uppercase tracking-[0.09em]">
                          <span className="text-orange-600">
                            {product.brand}
                          </span>
                          <span aria-hidden="true" className="text-steel-300">
                            /
                          </span>
                          <span className="text-steel-500">
                            {product.category}
                          </span>
                        </div>
                        <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-steel-500">
                          Catalogue model / series
                        </p>
                        <h2 className="mt-1 text-lg font-bold leading-snug text-navy-950">
                          <Link href={productHref} className="hover:text-orange-600">
                            {product.name}
                          </Link>
                        </h2>
                        {modelNumber !== product.name && (
                          <p className="mt-2 text-xs leading-5 text-steel-500">
                            Model number:{" "}
                            <span className="font-semibold text-steel-700">
                              {modelNumber}
                            </span>
                          </p>
                        )}
                        <p className="mt-3 flex-1 text-sm leading-6 text-steel-700">
                          {product.summary}
                        </p>
                        <div className="mt-5 grid gap-2 border-t border-steel-100 pt-4">
                          <Link
                            href={productHref}
                            className="inline-flex min-h-10 items-center justify-between gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
                          >
                            View details{" "}
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                          <Link
                            href={quoteHref}
                            className="button-primary min-h-10 w-full px-3 py-2 text-xs"
                          >
                            Request quote{" "}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="border border-dashed border-steel-300 px-6 py-14 text-center">
                <h2 className="text-lg font-bold text-navy-950">
                  No matching products
                </h2>
                <p className="mt-2 text-sm text-steel-700">
                  Try a different search or remove one or more filters.
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-orange-600 underline-offset-4 hover:underline"
                  onClick={clearAll}
                >
                  Clear all filters <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-7 text-xs leading-5 text-steel-500">
          Brand names are shown as recorded in the catalogue and do not by
          themselves indicate authorization or distributorship.
        </p>
      </div>
    </section>
  );
}
