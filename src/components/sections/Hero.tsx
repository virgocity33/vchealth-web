
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { ArrowRight, Zap, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const heroImage = getPlaceholderImage("hero-medical");

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 sm:w-96 sm:h-96 bg-primary/10 rounded-full blur-[80px] sm:blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 sm:w-96 sm:h-96 bg-secondary/10 rounded-full blur-[80px] sm:blur-[120px]" />

      <div className="container max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest animate-pulse">
            <Zap className="h-3 w-3 fill-primary" />
            90-Day Transformation Protocol
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1] tracking-tighter text-white break-words uppercase">
            FROM BLOAT <br />
            <span className="text-primary italic">TO THE GOAT</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white font-bold uppercase tracking-tight">
            MEN: LOSE 40LBS IN 90 DAYS ⚡️
          </p>
          <div className="space-y-2">
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Go from Bloat to 6-Pack with a 100% plant-based protocol. 
              <span className="block text-white font-semibold mt-2">
                🚫 NO cutting carbs. 🚫 NO eating buckets of protein.
              </span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base sm:text-lg px-8 py-7 font-black bg-primary text-background hover:bg-secondary hover:scale-105 transition-all glow-primary uppercase italic tracking-tighter"
              asChild
            >
              <Link href="#offers">Claim My Spot <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base sm:text-lg px-8 py-7 font-bold border-2 border-primary/20 text-white hover:bg-primary/10 hover:border-primary transition-all uppercase tracking-tighter"
              asChild
            >
              <Link href="#supplements">View Supplements</Link>
            </Button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary h-5 w-5" />
              <p className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Results Guaranteed</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-square sm:aspect-video lg:aspect-auto lg:h-[550px] w-full group mt-8 lg:mt-0">
          <div className="absolute inset-0 border-2 border-primary/20 rounded-[2.5rem] translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
          <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/10 glow-primary/20">
            <Image
              src={heroImage.imageUrl}
              alt="Transformation results"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              data-ai-hint="man fitness"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <p className="text-primary font-black italic uppercase text-xl">"I lost 42lbs in 11 weeks without touching a protein shake."</p>
                <p className="text-white/70 text-xs mt-1 font-bold">- MIKE, FROM BLOAT TO THE GOAT ALUMNI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
