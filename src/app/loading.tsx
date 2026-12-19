import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

/**
 * Skeleton bergaya Terra saat route sedang dimuat.
 * Sebagian besar halaman bersifat statis, jadi ini terutama
 * membantu navigasi pertama dan koneksi lambat.
 */
export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar isSubpage />
      <main
        id="main-content"
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 py-16"
        aria-busy="true"
      >
        <div className="animate-pulse space-y-6">
          <div className="h-3 w-40 rounded bg-surface-container-high" />
          <div className="h-10 w-3/4 rounded bg-surface-container-high" />
          <div className="h-10 w-1/2 rounded bg-surface-container-high" />
          <div className="h-4 w-2/3 rounded bg-surface-container" />
          <div className="h-4 w-1/2 rounded bg-surface-container" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <div className="h-40 rounded-xl bg-surface-container-low border border-outline-variant/40" />
            <div className="h-40 rounded-xl bg-surface-container-low border border-outline-variant/40" />
            <div className="h-40 rounded-xl bg-surface-container-low border border-outline-variant/40" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}