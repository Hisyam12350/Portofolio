import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NotFoundClient } from "@/components/NotFoundClient";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar isSubpage />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center focus:outline-none"
      >
        <NotFoundClient />
      </main>
      <Footer />
    </div>
  );
}
