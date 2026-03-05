"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Timer, Gift, Percent } from "lucide-react";

export function Offers() {
  const offerImage = PlaceHolderImages.find((img) => img.id === "offer-bundle")!;

  return (
    <section id="offers" className="py-24 bg-background/50 relative">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="bg-card border-2 border-primary/20 rounded-[2.5rem] overflow-hidden grid lg:grid-cols-2">
          <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-3 text-secondary animate-bounce">
              <Timer className="h-6 w-6" />
              <span className="font-bold uppercase tracking-widest text-sm">Limited Time Offer</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter uppercase italic leading-none">
              The <span className="text-primary">Ultimate</span> <br /> Starter Bundle
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Everything you need to kickstart your fitness journey. Includes Protein, Pre-Workout, and Multivitamins at an exclusive price.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <Gift className="h-10 w-10 text-primary" />
                <div>
                  <p className="font-bold text-white">Free Gift</p>
                  <p className="text-xs text-muted-foreground">Shaker Bottle</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <Percent className="h-10 w-10 text-secondary" />
                <div>
                  <p className="font-bold text-white">Save 25%</p>
                  <p className="text-xs text-muted-foreground">Retail Value $120</p>
                </div>
              </div>
            </div>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-6">
              <span className="text-5xl font-black text-white">$89.99</span>
              <Button size="lg" className="w-full sm:w-auto px-12 py-8 bg-primary text-background font-black text-xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all">
                Claim Offer Now
              </Button>
            </div>
          </div>
          <div className="relative min-h-[400px] lg:min-h-full overflow-hidden">
            <Image
              src={offerImage.imageUrl}
              alt={offerImage.description}
              fill
              className="object-cover"
              data-ai-hint={offerImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-transparent to-transparent hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
