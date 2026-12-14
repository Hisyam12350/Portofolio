import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";
import { articlesData, getArticleBySlug } from "@/data/articles";
import { portfolioData } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return articlesData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: `Artikel Tidak Ditemukan — ${portfolioData.profile.name}` };
  }
  return {
    title: `${article.title.id} — ${portfolioData.profile.name}`,
    description: article.excerpt.id,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar isSubpage />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 focus:outline-none"
      >
        <ArticleDetailClient article={article} />
      </main>
      <Footer />
    </div>
  );
}
