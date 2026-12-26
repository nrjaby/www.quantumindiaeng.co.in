import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, FileText } from "lucide-react";
import { products } from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Datasheets & Downloads",
  description:
    "Download datasheets and operating manuals for the current ARI Armaturen catalogue.",
};

export default function DownloadsPage() {
  const ariProducts = products.filter(
    (product) => product.brand === "ARI Armaturen",
  );

  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-orange-600">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} />
              </li>
              <li aria-current="page" className="text-navy-950">
                Downloads
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">Resources</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Datasheets &amp; Downloads
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              33 technical documents — product datasheets and operating &amp;
              maintenance manuals across the listed ARI Armaturen range.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col gap-5 rounded-lg border border-steel-200 bg-gradient-to-r from-navy-950/[0.06] to-navy-950/[0.02] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-navy-950/20 bg-white text-navy-950 shadow-sm">
              <BookOpen size={26} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-navy-950">
                Quantum India Engineering Product Catalogue
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                The complete current range in the catalogue — valves, steam
                traps, strainers and pressure-control equipment.
              </p>
            </div>
            <Link href="/contact#enquiry" className="button-primary shrink-0">
              Request catalogue <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mb-5 flex items-center gap-3 border-b border-steel-200 pb-4">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-500" />
            <h2 className="text-xl font-bold text-navy-950">ARI Armaturen</h2>
            <span className="ml-auto text-xs text-steel-500">
              {ariProducts.length} products
            </span>
          </div>

          <div className="space-y-2">
            {ariProducts.map((product) => {
              const datasheet = `/downloads/${product.slug}-datasheet.pdf`;
              const manual = `/downloads/${product.slug}-manual.pdf`;
              const hasExtraDatasheet =
                product.slug === "ari-ari-faba-plus-ansi";

              return (
                <article
                  key={product.slug}
                  className="flex flex-col gap-3 rounded-lg border border-steel-200 bg-white px-5 py-4 shadow-[0_1px_0_rgba(20,43,64,0.02)] transition-colors hover:border-navy-950/25 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-sm font-bold text-navy-950 hover:text-orange-600"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-steel-500">
                      {product.category}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={withPublicBasePath(datasheet)}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-9 items-center gap-2 rounded-md border border-steel-200 px-3 text-xs font-bold text-navy-950 transition-colors hover:border-orange-500 hover:text-orange-600"
                    >
                      <FileText size={14} aria-hidden="true" />
                      Datasheet
                    </a>
                    {hasExtraDatasheet ? (
                      <a
                        href={withPublicBasePath(
                          "/downloads/ari-ari-faba-plus-ansi-datasheet-2.pdf",
                        )}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-9 items-center gap-2 rounded-md border border-steel-200 px-3 text-xs font-bold text-navy-950 transition-colors hover:border-orange-500 hover:text-orange-600"
                      >
                        <FileText size={14} aria-hidden="true" />
                        FABA Plus 32.041 / 35.041
                      </a>
                    ) : null}
                    <a
                      href={withPublicBasePath(manual)}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-9 items-center gap-2 rounded-md border border-steel-200 px-3 text-xs font-bold text-navy-950 transition-colors hover:border-orange-500 hover:text-orange-600"
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      O&amp;M Manual
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>
    </main>
  );
}
