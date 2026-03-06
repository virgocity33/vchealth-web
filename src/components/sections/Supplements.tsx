
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Star, Eye } from "lucide-react";
import { MM_SUPPLEMENTS } from "@/lib/supplements-data";

const categories = ["All", "Daily Essentials", "Neurological", "Immune", "Detox"];

export function Supplements() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? MM_SUPPLEMENTS 
    : MM_SUPPLEMENTS.filter(p => p.category === activeCategory);

  return (
    <section id="supplements" className="py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
              VC Trusted <span className="text-primary">Supplements</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Specific forms of vitamins and herbs recommended by premium wellness protocols for maximum purity and effectiveness.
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
                <Link href={`/supplements/${product.slug}`}>
                  <Image
                    src={product.image.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={product.image.imageHint}
                  />
                </Link>
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-primary text-background font-bold border-none text-[9px] sm:text-[10px]">{product.category}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 space-y-4 flex-grow">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-white tracking-tighter leading-tight break-words hover:text-primary transition-colors">
                    <Link href={`/supplements/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <div className="flex items-center gap-1 text-secondary shrink-0">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
              </CardContent>
              <CardFooter className="p-4 sm:p-6 pt-0 flex flex-col gap-3">
                <div className="w-full h-px bg-white/5" />
                <Button 
                  variant="outline"
                  className="w-full border-primary/20 text-white font-bold hover:bg-primary/10 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                  asChild
                >
                  <Link href={`/supplements/${product.slug}`}>
                    Supplement Details <Eye className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
