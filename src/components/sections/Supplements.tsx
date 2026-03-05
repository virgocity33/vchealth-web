
"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { ExternalLink, Star } from "lucide-react";

const categories = ["All", "Daily Essentials", "Neurological", "Immune", "Detox"];

const products = [
  {
    id: "liquid-b12",
    name: "Liquid B12 (Adeno/Cyano)",
    category: "Daily Essentials",
    rating: 5.0,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Neurological Support", "Nerve Health", "Energy"],
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "liquid-zinc",
    name: "Liquid Zinc Sulfate",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-zinc"),
    benefits: ["Immune Strength", "Liver Support", "Antiviral"],
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "micro-c",
    name: "Micro-C with Rose Hips",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Adrenal Support", "Immune Boost", "Gentle"],
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "lemon-balm",
    name: "Lemon Balm Extract",
    category: "Neurological",
    rating: 4.8,
    image: getPlaceholderImage("supp-lemon-balm"),
    benefits: ["Calms System", "Sleep Aid", "Stress"],
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "spirulina",
    name: "Vimergy Spirulina Powder",
    category: "Detox",
    rating: 4.9,
    image: getPlaceholderImage("supp-b12"), // Using b12 as placeholder
    benefits: ["Heavy Metal Detox", "Brain Health", "Amino Acids"],
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "barley-grass",
    name: "Barley Grass Juice Powder",
    category: "Detox",
    rating: 5.0,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Digestive Health", "Detox", "Chlorophyll"],
    amazonUrl: "https://amazon.com/",
  }
];

export function Supplements() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="supplements" className="py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
              MM Trusted <span className="text-primary">Supplements</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Specific forms of vitamins and herbs recommended by Medical Medium protocols for maximum purity and effectiveness.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-background glow-primary"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group relative bg-card border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col">
              <CardHeader className="p-0 relative aspect-square overflow-hidden">
                <Image
                  src={product.image.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={product.image.imageHint}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-primary text-background font-bold border-none text-[9px] sm:text-[10px]">{product.category}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 space-y-4 flex-grow">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-white tracking-tighter leading-tight break-words">{product.name}</h3>
                  <div className="flex items-center gap-1 text-secondary shrink-0">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {product.benefits.map((benefit, idx) => (
                    <span key={idx} className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-muted-foreground bg-white/5 px-2 py-1 rounded">
                      {benefit}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-4 sm:p-6 pt-0 flex flex-col gap-3">
                <div className="w-full h-px bg-white/5" />
                <Button 
                  className="w-full bg-primary text-background font-bold hover:bg-secondary transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                  asChild
                >
                  <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer">
                    Buy on Amazon <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
