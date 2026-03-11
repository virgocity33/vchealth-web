import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProgramTeaser } from "@/components/sections/ProgramTeaser";
import { CoachingOverview } from "@/components/sections/CoachingOverview";
import { RecommendationTool } from "@/components/sections/RecommendationTool";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* AI Advisor Entry Point */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="container max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">
                AI <span className="text-primary italic">PROTOCOL ADVISOR</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
                Describe your symptoms. Our AI will analyze your needs and redirect you to the exact high-purity protocols for your transformation.
              </p>
            </div>
            <Suspense fallback={<div className="h-64 flex items-center justify-center text-primary italic font-black">INITIALIZING ADVISOR...</div>}>
              <RecommendationTool />
            </Suspense>
          </div>
        </section>

        <CoachingOverview />
        <ProgramTeaser />
      </main>
      <Footer />
    </div>
  );
}
