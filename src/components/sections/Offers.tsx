
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Timer, Trophy, Flame, ChevronRight } from "lucide-react";

export function Offers() {
  const offerImage = getPlaceholderImage("offer-bundle");

  return (
    <section id="offers" className="py-24 bg-background/50 relative">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="bg-card border-2 border-primary/20 rounded-[3rem] overflow-hidden grid lg:grid-cols-2">
          <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-3 text-primary">
              <Flame className="h-6 w-6 animate-pulse" />
              <span className="font-black uppercase tracking-widest text-sm">High-Ticket Transformation</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter uppercase italic leading-[0.9]">
              FROM BLOAT TO <span className="text-primary italic">THE GOAT</span> <br /> 
              90-DAY PROGRAM
            </h2>
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stop destroying your gut with "buckets of protein" and starving yourself of carbs. Our plant-based protocol resets your metabolism and melts fat while building lean, high-performance muscle.
              </p>
              <ul className="space-y-3">
                {[
                  "Lose up to 40lbs in 12 weeks",
                  "No carb-cutting or keto-flu",
                  "Elite plant-based nutrition strategy",
                  "Customized protocol for high-performance men"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white font-bold italic text-sm">
                    <Trophy className="h-4 w-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-6 flex flex-col sm:flex-row items-center gap-8">
              <div className="text-center sm:text-left">
                <p className="text-muted-foreground text-xs uppercase font-bold tracking-widest mb-1">Limited Availability</p>
                <span className="text-5xl font-black text-white italic tracking-tighter">$2,499</span>
              </div>
              <Button size="lg" className="w-full sm:w-auto px-12 py-9 bg-primary text-background font-black text-xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all group">
                Apply Now <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          <div className="relative min-h-[450px] lg:min-h-full overflow-hidden">
            <Image
              src={offerImage.imageUrl}
              alt="Transformation high-ticket offer"
              fill
              className="object-cover"
              data-ai-hint="fitness transformation"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-transparent to-transparent hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:hidden" />
            <div className="absolute top-8 right-8 bg-primary text-background p-4 rounded-full font-black text-center h-24 w-24 flex flex-col justify-center items-center shadow-2xl animate-bounce">
              <span className="text-xs uppercase leading-none">Only</span>
              <span className="text-2xl leading-none">5</span>
              <span className="text-[10px] uppercase leading-none">Spots Left</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
