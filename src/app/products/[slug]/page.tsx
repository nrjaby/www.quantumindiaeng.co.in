import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
} from "lucide-react";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/products/product-grids";
import {
  getProductBySlug,
  getProductBrandHref,
  getProductCategoryHref,
  products,
} from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return {
    title: product?.name ?? "Product",
    description: product?.summary,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const modelNumber =
    product.specifications.find((specification) =>
      /^model(?: number| no\.?)?$/i.test(specification.label),
    )?.value ?? product.name;
  const specifications = product.specifications.filter(
    ({ label, value }) => label.trim() && value.trim(),
  );
  const features = product.features.filter((feature) => feature.trim());
  const industries = product.industries.filter((industry) => industry.trim());
  const relatedProducts = products
    .filter(
      (item) =>
        item.slug !== product.slug &&
        (item.category === product.category || item.brand === product.brand),
    )
    .sort((first, second) => {
      const firstMatchesCategory = first.category === product.category;
      const secondMatchesCategory = second.category === product.category;

      if (firstMatchesCategory !== secondMatchesCategory) {
        return firstMatchesCategory ? -1 : 1;
      }
      return first.name.localeCompare(second.name);
    })
    .slice(0, 3);
  const relatedProductCards = relatedProducts.map((related) => ({
    name: related.name,
    category: related.category,
    image: related.image,
    href: `/products/${related.slug}`,
  }));
  const productEnquiryHref = `/contact?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}&model=${encodeURIComponent(modelNumber)}#enquiry`;

  return (
    <main>
      <div className="page-gutter mx-auto max-w-[1440px] pt-7">
        <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-orange-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-orange-600">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={getProductBrandHref(product.brand)}
                className="hover:text-orange-600"
              >
                {product.brand}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={getProductCategoryHref(product.category)}
                className="hover:text-orange-600"
              >
                {product.category}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy-950">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      <section
        id="overview"
        className="page-gutter mx-auto grid max-w-[1440px] gap-8 py-8 sm:py-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14 lg:py-12"
      >
        <div>
          <div className="relative aspect-[1.15] min-h-[260px] overflow-hidden border border-steel-200 bg-paper sm:aspect-[1.25] sm:min-h-[300px] lg:aspect-[1.1]">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 48vw"
                className={
                  product.imageFit === "contain"
                    ? "object-contain p-6 sm:p-10"
                    : "object-cover"
                }
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-sm text-steel-500">
                Product image unavailable
              </div>
            )}
          </div>
          <p className="mt-3 text-xs leading-5 text-steel-500">
            Product imagery is illustrative and may not depict the exact
            manufacturer model.
          </p>
          {product.galleryImages?.length ? (
            <div className="mt-4 grid grid-cols-2 gap-3">
              {product.galleryImages.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[1.25] overflow-hidden border border-steel-200 bg-white"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-contain p-3"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-center lg:py-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
            <Link
              href={getProductBrandHref(product.brand)}
              className="text-orange-600 hover:text-navy-950"
            >
              {product.brand}
            </Link>
            <span aria-hidden="true" className="text-steel-300">
              /
            </span>
            <Link
              href={getProductCategoryHref(product.category)}
              className="text-steel-500 hover:text-navy-950"
            >
              {product.category}
            </Link>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-steel-500">
            Product name / model series
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
            {product.name}
          </h1>
          {modelNumber !== product.name && (
            <p className="mt-3 text-sm text-steel-700">
              Model number:{" "}
              <span className="font-semibold text-navy-950">{modelNumber}</span>
            </p>
          )}
          <p className="mt-5 max-w-2xl text-base leading-7 text-steel-700">
            {product.summary}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={productEnquiryHref} className="button-primary">
              Request a Quote{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="#specifications"
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-steel-200 bg-white px-4 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-950"
            >
              View specifications <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-5 text-xs leading-5 text-steel-500">
            Catalogue details are indicative. Confirm sizing, materials,
            ratings and availability for the application before selection.
          </p>
        </div>
      </section>

      <nav
        aria-label="Product information sections"
        className="border-y border-steel-200 bg-white"
      >
        <ul className="page-gutter mx-auto flex max-w-[1440px] gap-6 overflow-x-auto whitespace-nowrap py-4 text-sm font-semibold text-steel-700">
          <li>
            <a href="#overview" className="hover:text-orange-600">
              Overview
            </a>
          </li>
          <li>
            <a href="#specifications" className="hover:text-orange-600">
              Specifications
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-orange-600">
              Features
            </a>
          </li>
          <li>
            <a href="#applications" className="hover:text-orange-600">
              Applications
            </a>
          </li>
          <li>
            <a href="#downloads" className="hover:text-orange-600">
              Downloads
            </a>
          </li>
        </ul>
      </nav>

      {specifications.length > 0 && (
        <section
          id="specifications"
          className="scroll-mt-24 bg-paper py-12 sm:py-16"
        >
          <div className="page-gutter mx-auto max-w-[1440px]">
            <div className="max-w-3xl">
              <span className="eyebrow">Technical specifications</span>
              <h2 className="section-title mt-4 text-navy-950">
                Product specifications
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                Values below are transcribed from the available catalogue data.
                Confirm final selection against the product documentation.
              </p>
            </div>
            <div className="mt-7 overflow-x-auto border border-steel-200 bg-white">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <caption className="sr-only">
                  Technical specifications for {product.name}
                </caption>
                <thead className="bg-navy-950 text-white">
                  <tr>
                    <th
                      scope="col"
                      className="w-[38%] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] sm:px-5"
                    >
                      Specification
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] sm:px-5"
                    >
                      Catalogue value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-200">
                  {specifications.map((specification) => (
                    <tr key={specification.label}>
                      <th
                        scope="row"
                        className="px-4 py-3 text-sm font-semibold text-steel-500 sm:px-5"
                      >
                        {specification.label}
                      </th>
                      <td className="px-4 py-3 text-sm leading-6 text-navy-950 sm:px-5">
                        {specification.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {features.length > 0 && (
        <section
          id="features"
          className="scroll-mt-24 bg-white py-12 sm:py-16"
        >
          <div className="page-gutter mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div className="max-w-lg">
              <span className="eyebrow">Product features</span>
              <h2 className="section-title mt-4 text-navy-950">
                Designed for the stated product duties.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 border border-steel-200 bg-white p-5 text-sm leading-6 text-steel-700"
                >
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-orange-600"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {industries.length > 0 && (
        <section
          id="applications"
          className="scroll-mt-24 bg-paper py-12 sm:py-16"
        >
          <div className="page-gutter mx-auto max-w-[1440px]">
            <div className="max-w-2xl">
              <span className="eyebrow">Applications</span>
              <h2 className="section-title mt-4 text-navy-950">
                Industries listed for this product.
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                These applications come from the current product catalogue.
                Suitability depends on the operating conditions and final
                product selection.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-3">
              {industries.map((industry) => (
                <li
                  key={industry}
                  className="border border-steel-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-950"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        id="downloads"
        className="scroll-mt-24 bg-white py-12 sm:py-16"
      >
        <div className="page-gutter mx-auto flex max-w-[1440px] flex-col gap-6 border border-steel-200 bg-white p-5 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-2xl gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper text-navy-950">
              <FileText size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-orange-600">
                Downloads
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy-950">
                Product documentation
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                No product-specific manufacturer datasheet is currently listed
                for this item. Contact us to discuss documentation for your
                application.
              </p>
            </div>
          </div>
          <Link href={productEnquiryHref} className="button-primary shrink-0">
            Request documentation{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section
          id="related-products"
          className="scroll-mt-24 bg-paper py-12 sm:py-16"
        >
          <div className="page-gutter mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow">Explore the range</span>
                <h2 className="section-title mt-4 text-navy-950">
                  Related products
                </h2>
                <p className="mt-3 text-sm text-steel-700">
                  Related by product category or manufacturer brand.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
              >
                All products <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6">
              <ProductGrid products={relatedProductCards} />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
