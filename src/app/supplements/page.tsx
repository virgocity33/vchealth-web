
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Supplements } from "@/components/sections/Supplements";
import { RecommendationTool } from "@/components/sections/RecommendationTool";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function SupplementsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-7xl mx-auto px-4">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group uppercase font-black italic tracking-widest text-xs"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <div className="space-y-24">
            <section>
              <div className="text-center space-y-4 mb-12">
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-none">
                  SUPPLEMENT <span className="text-primary italic">ADVISOR</span>
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
                  Deep dive into specific supplements for your transformation goals.
                </p>
              </div>
              <Suspense fallback={<div className="h-64 flex items-center justify-center text-primary italic font-black">INITIALIZING ADVISOR...</div>}>
                <RecommendationTool />
              </Suspense>
            </section>

            <section id="all-supplements">
              <Supplements />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
