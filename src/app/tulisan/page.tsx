import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticlesIndexClient } from "@/components/ArticlesIndexClient";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Tulisan & Catatan Teknis — ${portfolioData.profile.name}`,
  description:
    "Catatan teknis seputar arsitektur database, frontend modern, dan praktik DevOps.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar isSubpage />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 focus:outline-none"
      >
        <ArticlesIndexClient />
      </main>
      <Footer />
    </div>
  );
}
