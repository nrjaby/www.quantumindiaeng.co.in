import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical engineering and operations insight from Quantum India Engineering.",
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-[#e8eef5]">
        <div className="page-gutter mx-auto max-w-[1440px] py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-steel-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-navy-950">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-steel-700">
                Blog
              </li>
            </ol>
          </nav>
          <div className="max-w-6xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-steel-700">
              Engineering insights &amp; guides
            </p>
            <h1 className="mt-5 text-[clamp(2.5rem,5vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-navy-950">
              Quantum India Engineering insights
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-steel-700 sm:text-lg">
              Practical guidance for product selection, process operation and
              maintenance planning, written for industrial teams.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="flex min-h-[310px] flex-col rounded-[14px] border border-[#d9dee7] bg-white p-6 shadow-sm sm:p-7"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-navy-900">
                {article.category}
              </p>
              <h2 className="mt-5 text-xl font-bold leading-snug text-navy-950">
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:text-orange-600"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-steel-700">
                {article.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-steel-200 pt-4 text-sm">
                <time className="text-steel-500">{article.date}</time>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-2 font-bold text-navy-950 hover:text-orange-600"
                >
                  Read <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
