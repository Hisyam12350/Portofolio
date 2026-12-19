import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";
import { articlesData, getArticleBySlug } from "@/data/articles";
import { portfolioData } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";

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
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title.id,
    description: article.excerpt.id,
    alternates: { canonical: `/tulisan/${slug}` },
    openGraph: {
      type: "article",
      locale: "id_ID",
      url: `/tulisan/${slug}`,
      title: article.title.id,
      description: article.excerpt.id,
      publishedTime: article.datePublished,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: article.title.id,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title.id,
      description: article.excerpt.id,
      images: ["/opengraph-image"],
    },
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

  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.id,
    description: article.excerpt.id,
    datePublished: article.datePublished,
    author: {
      "@type": "Person",
      name: portfolioData.profile.name,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/tulisan/${slug}`,
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
