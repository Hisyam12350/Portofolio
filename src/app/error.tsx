"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErrorClient } from "@/components/ErrorClient";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Di produksi, pesan internal tidak dibocorkan ke pengguna.
  const message =
    process.env.NODE_ENV === "development" ? error.message : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar isSubpage />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center focus:outline-none"
      >
        <ErrorClient message={message} onRetry={reset} />
      </main>
      <Footer />
    </div>
  );
}