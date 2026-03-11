
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, CheckCircle2, ArrowRight, User } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    id: "45min",
    name: "Deep Dive",
    subtitle: "Transformation Coaching",
    price: "$99",
    duration: "45 Minutes",
    color: "primary",
    features: ["Full Protocol Review", "Custom Meal Strategy", "Supplement Precision", "Direct Q&A"],
    cta: "Book Deep Dive"
  },
  {
    id: "15min",
    name: "Rapid Check",
    subtitle: "Protocol Fine-Tuning",
    price: "$39",
    duration: "15 Minutes",
    color: "secondary",
    features: ["Quick Protocol Adjustment", "Acute Symptom Review", "Maintenance Advice"],
    cta: "Book Rapid Check"
  }
];

export function CoachingOverview() {
  return (
    <section id="coaching" className="py-24 bg-background relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-black uppercase tracking-widest italic">
            <User className="h-4 w-4" />
            Elite 1-on-1 Access
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9]">
            OPTIMIZE YOUR <span className="text-primary italic">PROTOCOL</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
            Personalized guidance to accelerate your 90-day transformation. Get direct answers on your specific plant-based protocol and performance goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card key={tier.id} className="bg-card border-white/5 overflow-hidden rounded-[2.5rem] hover:border-primary/20 transition-all group">
              <CardContent className="p-8 md:p-12 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">{tier.name}</h3>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{tier.subtitle}</p>
                  </div>
                  <span className={`text-4xl font-black italic tracking-tighter ${tier.color === 'primary' ? 'text-primary' : 'text-secondary'}`}>
                    {tier.price}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-white/80 font-bold italic text-sm">
                  <Clock className={`h-4 w-4 ${tier.color === 'primary' ? 'text-primary' : 'text-secondary'}`} /> {tier.duration}
                </div>

                <ul className="space-y-4">
                  {tier.features.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${tier.color === 'primary' ? 'text-primary' : 'text-secondary'}`} /> {item}
                    </li>
                  ))}
                </ul>

                <Button 
                  asChild
                  size="lg"
                  className={`w-full h-16 rounded-2xl font-black text-lg uppercase italic tracking-tighter transition-all ${
                    tier.color === "primary" 
                      ? "bg-primary text-background hover:bg-secondary glow-primary" 
                      : "bg-secondary text-background hover:bg-primary glow-accent"
                  }`}
                >
                  <Link href={`/book?package=${tier.id}`}>
                    {tier.cta} <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
