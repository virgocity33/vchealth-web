"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Zap } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-lifestyle")!;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />

      <div className="container max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest animate-pulse">
            <Zap className="h-3 w-3 fill-primary" />
            Empowering Your Vitality
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter text-white">
            UNLEASH YOUR <br />
            <span className="text-primary italic">PEAK PERFORMANCE</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
            Scientifically formulated supplements designed to fuel your ambition, enhance recovery, and optimize your daily health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              size="lg"
              className="text-lg px-8 py-7 font-bold bg-primary text-background hover:bg-secondary hover:scale-105 transition-all glow-primary uppercase tracking-tighter"
            >
              Shop Supplements <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-7 font-bold border-2 border-primary/20 text-white hover:bg-primary/10 hover:border-primary transition-all uppercase tracking-tighter"
            >
              View Offers
            </Button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
            <div>
              <p className="text-2xl font-bold text-white">50k+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Active Users</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Pure Ingredients</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-square lg:aspect-auto lg:h-[600px] w-full group">
          <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 glow-primary/20">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
