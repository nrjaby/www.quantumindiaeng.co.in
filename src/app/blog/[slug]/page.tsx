import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/articles";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  return {
    title: article?.title ?? "Article",
    description: article?.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
      <div className="page-gutter mx-auto max-w-[1440px] pt-7">
        <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-orange-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-orange-600">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate text-navy-950">
              {article.title}
            </li>
          </ol>
        </nav>
      </div>

      <article className="page-gutter mx-auto max-w-[1440px] py-8 sm:py-12">
        <header className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
            {article.category} <span className="px-1 text-steel-300">/</span>{" "}
            <time>{article.date}</time>
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950 sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-steel-700">
            {article.excerpt}
          </p>
        </header>

        <div className="mx-auto mt-8 max-w-3xl">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-8 text-steel-700">
              {paragraph}
            </p>
          ))}
          <section className="mt-10 flex flex-col justify-between gap-5 border border-steel-200 bg-[#f8fafc] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="font-bold text-navy-950">
                Need help with a product or application?
              </h2>
              <p className="mt-2 text-sm leading-6 text-steel-700">
                Share your requirements with Quantum India Engineering.
              </p>
            </div>
            <Link
              href="/contact#enquiry"
              className="button-primary shrink-0"
            >
              Talk to our team <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>
          <div className="mt-7 border-t border-steel-200 pt-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-950 hover:text-orange-600"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              All articles
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
