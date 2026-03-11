
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Trophy, Flame, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";

export function ProgramTeaser() {
  const offerImage = getPlaceholderImage("offer-bundle");

  return (
    <section id="offers" className="py-24 bg-background relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="bg-card border-2 border-primary/20 rounded-[3rem] overflow-hidden grid lg:grid-cols-2 group hover:border-primary/40 transition-all duration-500">
          <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-3 text-primary">
              <Flame className="h-6 w-6 animate-pulse" />
              <span className="font-black uppercase tracking-widest text-sm">High-Ticket Transformation</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter uppercase italic leading-[0.9]">
              from BLOAT to <span className="text-primary italic">the GOAT</span> <br /> 
              90-DAY PROGRAM
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our signature 100% plant-based protocol designed for high-performance men who are tired of being bloated and want to reveal elite muscle definition.
              </p>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 italic font-bold text-white">
                <Zap className="h-5 w-5 text-primary fill-primary" />
                <span>Lose up to 40lbs in 12 weeks. Results Guaranteed.</span>
              </div>
            </div>
            
            <div className="pt-6">
              <Button 
                asChild
                size="lg" 
                className="w-full sm:w-auto px-12 py-9 bg-primary text-background font-black text-xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all group"
              >
                <Link href="/program">
                  Explore the Protocol <ChevronRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative min-h-[400px] lg:min-h-full overflow-hidden">
            <Image
              src={offerImage.imageUrl}
              alt="Transformation high-ticket offer"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              data-ai-hint="fitness transformation"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-transparent to-transparent hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:hidden" />
            <div className="absolute top-8 right-8 bg-primary text-background p-4 rounded-full font-black text-center h-24 w-24 flex flex-col justify-center items-center shadow-2xl animate-bounce">
              <span className="text-xs uppercase leading-none">VIP</span>
              <span className="text-2xl leading-none">5</span>
              <span className="text-[10px] uppercase leading-none">Spots Left</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
