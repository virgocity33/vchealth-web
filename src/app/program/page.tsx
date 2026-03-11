
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MM_SUPPLEMENTS } from "@/lib/supplements-data";
import { Button } from "@/components/ui/button";
import { Trophy, Flame, ChevronRight, CheckCircle2, Zap } from "lucide-react";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import Link from "next/link";

export default function ProgramPage() {
  const offerImage = getPlaceholderImage("offer-bundle");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 text-primary">
                  <Flame className="h-6 w-6 animate-pulse" />
                  <span className="font-black uppercase tracking-widest text-sm italic">Elite Transformation Protocol</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">
                  from BLOAT <br />
                  <span className="text-primary italic">to the GOAT</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  The definitive 90-day protocol for high-performance men. Stop following myths. Start achieving radical physiological transformation.
                </p>
              </div>

              <div className="space-y-8">
                <h3 className="text-white font-black uppercase tracking-widest text-sm italic border-l-4 border-primary pl-4">The Protocol Includes:</h3>
                <div className="grid gap-4">
                  {[
                    "90-Day Step-by-Step Nutrition Roadmap",
                    "Customized High-Purity Supplement Protocol",
                    "Elite Performance Training Strategy",
                    "Weekly Private Accountability Check-ins",
                    "Direct Access to the VC Health Internal Network"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-white font-bold italic group">
                      <CheckCircle2 className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-lg tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-[3rem] bg-white/5 border border-primary/20 glow-primary/10 space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
                  <div className="text-center sm:text-left">
                    <p className="text-muted-foreground text-xs uppercase font-bold tracking-widest mb-1">Total Investment</p>
                    <span className="text-7xl font-black text-white italic tracking-tighter">$2,499</span>
                  </div>
                  <Button size="lg" className="w-full sm:w-auto px-12 py-10 bg-primary text-background font-black text-2xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all group rounded-2xl">
                    Apply Now <ChevronRight className="ml-2 h-8 w-8 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
                <p className="text-[10px] text-muted-foreground text-center uppercase font-bold tracking-[0.2em] opacity-50">
                  Strictly Limited to 5 Clients Per Cohort for Maximum Precision
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 glow-primary/20">
              <Image
                src={offerImage.imageUrl}
                alt="Transformation Results"
                fill
                className="object-cover"
                data-ai-hint="man fitness results"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 bg-black/60 backdrop-blur-xl p-8 rounded-3xl border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="h-6 w-6 text-primary fill-primary" />
                  <span className="text-primary font-black uppercase tracking-widest text-sm">Real Results</span>
                </div>
                <p className="text-2xl font-black text-white italic tracking-tighter leading-tight">
                  "I reclaimed my vitality, lost 40lbs, and finally saw my abs after 15 years. This protocol is the truth."
                </p>
                <p className="text-muted-foreground font-bold uppercase text-xs mt-4 tracking-widest">— ALUMNI CLIENT</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
