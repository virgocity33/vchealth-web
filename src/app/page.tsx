
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProgramTeaser } from "@/components/sections/ProgramTeaser";
import { CoachingOverview } from "@/components/sections/CoachingOverview";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <CoachingOverview />
        
        <section className="py-24 bg-background">
          <div className="container max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none mb-8">
              ELITE <span className="text-primary italic">SUPPLEMENTS</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium mb-12">
              High-purity liquid extracts curated for peak performance and systemic resilience.
            </p>
          </div>
        </section>

        <ProgramTeaser />
      </main>
      <Footer />
    </div>
  );
}
