"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { productBrands, productCategories, products } from "@/data/products";

function filterButtonClasses(active: boolean) {
  return `min-h-9 rounded-full border px-4 text-xs font-semibold transition-colors ${
    active
      ? "border-navy-950 bg-navy-950 text-white"
      : "border-steel-200 bg-white text-steel-700 hover:border-navy-950 hover:text-navy-950"
  }`;
}

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const requestedBrand = searchParams.get("brand")?.toLowerCase();

    setCategory(searchParams.get("category") ?? "");
    setBrand(
      productBrands.find((item) => item.toLowerCase() === requestedBrand) ?? "",
    );
  }, []);
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        !category || product.category.toLowerCase() === category.toLowerCase();
      const matchesBrand = !brand || product.brand === brand;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.brand} ${product.category} ${product.summary}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [brand, category, query]);

  return (
    <section className="page-gutter py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 flex flex-col gap-4 border-b border-steel-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-steel-700">
              Showing <span className="font-bold text-navy-950">{filteredProducts.length}</span>{" "}
              of {products.length} products
            </p>
            <p className="mt-2 text-xs leading-5 text-steel-500">
              Confirm product configuration, availability and project-specific
              technical requirements before specifying.
            </p>
          </div>

          <label className="flex min-h-11 w-full items-center gap-3 border border-steel-200 bg-white px-3 sm:max-w-xs">
            <Search size={17} className="shrink-0 text-steel-500" aria-hidden="true" />
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-steel-500"
            />
          </label>
        </div>

        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
            <SlidersHorizontal size={14} aria-hidden="true" />
            Filter by brand
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={!brand}
              className={filterButtonClasses(!brand)}
              onClick={() => setBrand("")}
            >
              All products
            </button>
            {productBrands.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={brand === item}
                className={filterButtonClasses(brand === item)}
                onClick={() => setBrand(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
          <SlidersHorizontal size={14} aria-hidden="true" />
          Filter by category
        </div>
        <div className="mb-9 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!category}
            className={filterButtonClasses(!category)}
            onClick={() => setCategory("")}
          >
            All categories
          </button>
          {productCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={filterButtonClasses(category === item)}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredProducts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex min-h-[480px] flex-col overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[1.25] overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                      product.imageFit === "contain"
                        ? "object-contain p-4"
                        : "object-cover"
                    }`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.09em] text-orange-600">
                      {product.brand}
                    </span>
                    <span className="text-[0.65rem] font-medium text-steel-500">
                      {product.category}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold leading-snug text-navy-950">
                    {product.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-steel-700">
                    {product.summary}
                  </p>
                  <span className="mt-5 border-t border-steel-100 pt-4 text-xs font-bold text-navy-950">
                    View product details <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-steel-300 px-6 py-14 text-center">
            <h2 className="text-lg font-bold text-navy-950">No matching products</h2>
            <p className="mt-2 text-sm text-steel-700">
              Adjust your search or clear the selected filters.
            </p>
            <button
              type="button"
              className="mt-5 text-sm font-bold text-orange-600 underline underline-offset-4"
              onClick={() => {
                setBrand("");
                setCategory("");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
