import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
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

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.slug !== product.slug,
    )
    .slice(0, 3);
  const productEnquiryHref = `/contact?product=${encodeURIComponent(product.name)}#enquiry`;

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

      <section className="page-gutter mx-auto grid max-w-[1440px] gap-8 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-12">
        <div>
          <div className="relative min-h-[360px] overflow-hidden rounded-sm bg-white sm:min-h-[500px]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className={
                product.imageFit === "contain"
                  ? "object-contain p-6 sm:p-10"
                  : "object-cover"
              }
            />
          </div>
          {product.galleryImages?.length ? (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {product.galleryImages.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[1.25] overflow-hidden border border-steel-200 bg-white"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-contain p-3"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
            <span className="text-orange-600">{product.brand}</span>
            <span aria-hidden="true" className="text-steel-300">/</span>
            <span className="text-steel-500">{product.category}</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-steel-700">
            {product.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={productEnquiryHref} className="button-primary">
              Enquire about this product <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href={productEnquiryHref}
              className="inline-flex min-h-11 items-center gap-2 border border-steel-200 px-4 text-sm font-semibold text-navy-950 hover:border-navy-950"
            >
              <FileText size={16} aria-hidden="true" />
              Request product literature
            </Link>
          </div>

          <p className="mt-5 text-xs leading-5 text-steel-500">
            Catalogue details are indicative. Confirm final sizing, materials,
            ratings and availability for the application before selection.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="page-gutter mx-auto grid max-w-[1440px] gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
              Technical specifications
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-950">
              Product specifications
            </h2>
            <dl className="mt-6 divide-y divide-steel-200 border-y border-steel-200 bg-white">
              {product.specifications.map((specification) => (
                <div
                  key={specification.label}
                  className="grid gap-1 px-4 py-3 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4 sm:px-5"
                >
                  <dt className="text-sm font-semibold text-steel-500">
                    {specification.label}
                  </dt>
                  <dd className="text-sm font-medium text-navy-950">
                    {specification.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
              Key features
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-950">
              Product features
            </h2>
            <ul className="mt-6 space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-6 text-steel-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-steel-200 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-steel-500">
                Typical industries
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-steel-200 bg-white px-3 py-1.5 text-xs font-medium text-steel-700"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="page-gutter mx-auto max-w-[1440px] py-12 sm:py-16">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                Explore the range
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-950">
                Related products
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600 sm:inline-flex"
            >
              All products <ArrowLeft size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <Link
                key={related.slug}
                href={`/products/${related.slug}`}
                className="border border-steel-200 bg-white p-5 hover:border-navy-900"
              >
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-orange-600">
                  {related.brand} · {related.category}
                </p>
                <h3 className="mt-2 font-semibold text-navy-950">{related.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-steel-700">
                  View details <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
