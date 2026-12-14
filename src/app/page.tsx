import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { TestimonialAndWritingSection } from "@/components/TestimonialAndWritingSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 focus:outline-none"
      >
        <Hero />
        <ProjectsSection />
        <TechStackSection />
        <ExperienceSection />
        <AchievementsSection />
        <TestimonialAndWritingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
