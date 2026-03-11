
"use client";

import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Zap, Target, Apple, Dumbbell } from "lucide-react";

const principles = [
  { icon: Apple, title: "CARBS ARE FUEL", desc: "We don't cut carbs. We use them to drive performance and shred fat." },
  { icon: Zap, title: "NO PROTEIN OVERLOAD", desc: "Forget the 'buckets of protein' myth. We focus on clean, bioavailable plant power." },
  { icon: Target, title: "PRECISION RESULTS", desc: "A specific 90-day protocol designed to take you from bloat to 6-pack." },
];

export function About() {
  const aboutImage = getPlaceholderImage("about-mission");

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-[3rem] blur-2xl group-hover:bg-primary/30 transition-all" />
            <div className="relative rounded-[3rem] overflow-hidden border border-white/10 aspect-square">
              <Image
                src={aboutImage.imageUrl}
                alt="Our fitness philosophy"
                fill
                className="object-cover"
                data-ai-hint="strong man"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-card border border-primary/30 p-8 rounded-3xl hidden md:block glow-primary">
              <Dumbbell className="h-12 w-12 text-primary mx-auto mb-2" />
              <p className="text-4xl font-black text-white italic tracking-tighter">90 DAYS</p>
              <p className="text-xs font-bold uppercase tracking-widest text-primary text-center">Transformation</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic leading-none">
                THE <span className="text-primary italic">from BLOAT to the GOAT</span> <br /> PHILOSOPHY
              </h2>
              <p className="text-xl text-white font-bold leading-relaxed italic">
                Radical results require radical shifts in perspective.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Most men fail their weight loss journey because they follow outdated advice: "Eat more protein" and "Cut the carbs." At VC Health, we've proven that the opposite is the key to elite performance. By leveraging plant-based nutrition, we eliminate systemic inflammation (the bloat) and reveal the lean muscle underneath.
              </p>
            </div>

            <div className="grid gap-6">
              {principles.map((p, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                    <p.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white italic tracking-tight uppercase">{p.title}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
