
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { ArrowRight, Sparkles } from "lucide-react";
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
            <Sparkles className="h-3 w-3 fill-primary" />
            Premium Protocol Support
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white break-words uppercase">
            HEAL YOUR BODY <br />
            <span className="text-primary italic">WITH NATURE</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Curated, high-quality supplements recommended by holistic wellness protocols to help you cleanse, recover, and reach peak vitality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7 font-bold bg-primary text-background hover:bg-secondary hover:scale-105 transition-all glow-primary uppercase tracking-tighter"
              asChild
            >
              <Link href="#supplements">View Protocols <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7 font-bold border-2 border-primary/20 text-white hover:bg-primary/10 hover:border-primary transition-all uppercase tracking-tighter"
              asChild
            >
              <Link href="#recommendation">AI Support</Link>
            </Button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4">
            <div>
              <p className="text-lg sm:text-2xl font-bold text-white">Pure</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">No Fillers</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <p className="text-lg sm:text-2xl font-bold text-white">Trusted</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Wellness Protocol</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-square sm:aspect-video lg:aspect-auto lg:h-[500px] w-full group mt-8 lg:mt-0">
          <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 glow-primary/20">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
