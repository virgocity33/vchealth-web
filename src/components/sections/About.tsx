"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, ShieldCheck, Microscope, Leaf } from "lucide-react";

const values = [
  { icon: ShieldCheck, title: "Quality First", desc: "Rigorous 3rd-party testing on every batch." },
  { icon: Microscope, title: "Science-Backed", desc: "Formulas developed by health professionals." },
  { icon: Leaf, title: "Clean Labels", desc: "No fillers, no proprietary blends, pure honesty." },
];

export function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-mission")!;

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl group-hover:bg-primary/30 transition-all" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-video lg:aspect-square">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-card border border-primary/30 p-8 rounded-3xl hidden md:block glow-primary">
              <p className="text-5xl font-black text-primary italic tracking-tighter">EST. 2024</p>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mt-1 text-center">Innovating Health</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
                Our <span className="text-primary">Mission</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                VC Health was born from a simple realization: the fitness industry is cluttered with noise. We chose to cut through that noise with radical transparency and uncompromised quality.
              </p>
              <p className="text-muted-foreground">
                We believe that vitality shouldn't be a mystery. Our goal is to provide you with the cleanest, most effective tools to reach your peak performance, whether that's in the gym, the boardroom, or at home.
              </p>
            </div>

            <div className="grid gap-6">
              {values.map((v, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                    <v.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">{v.title}</h3>
                    <p className="text-sm text-muted-foreground">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <CheckCircle2 className="h-5 w-5" />
                <span>GMP Certified Facility</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
