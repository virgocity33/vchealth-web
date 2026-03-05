"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShoppingCart, Star, Plus } from "lucide-react";

const categories = ["All", "Muscle", "Focus", "Vitamins", "Energy"];

const products = [
  {
    id: "p1",
    name: "VC PURE WHEY",
    category: "Muscle",
    price: "$54.99",
    rating: 4.9,
    image: PlaceHolderImages.find((img) => img.id === "supplement-protein")!,
    benefits: ["25g Protein", "Fast Absorption", "Zero Sugars"],
  },
  {
    id: "p2",
    name: "DAILY MULTI+",
    category: "Vitamins",
    price: "$29.99",
    rating: 4.8,
    image: PlaceHolderImages.find((img) => img.id === "supplement-vitamins")!,
    benefits: ["24 Essential Minerals", "Immune Support", "Energy Boost"],
  },
  {
    id: "p3",
    name: "IGNITE PRE-WORKOUT",
    category: "Energy",
    price: "$44.99",
    rating: 5.0,
    image: PlaceHolderImages.find((img) => img.id === "supplement-preworkout")!,
    benefits: ["Explosive Energy", "L-Citrulline", "No Crash"],
  },
  {
    id: "p4",
    name: "VC FOCUS FLOW",
    category: "Focus",
    price: "$39.99",
    rating: 4.7,
    image: PlaceHolderImages.find((img) => img.id === "supplement-protein")!, // Fallback to protein for variety
    benefits: ["Mental Clarity", "Ashwagandha", "Non-Stimulant"],
  },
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
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
              Premium <span className="text-primary">Supplements</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Engineered for results. Our selection covers everything from muscle building to cognitive performance.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group relative bg-card border-white/5 overflow-hidden hover:border-primary/50 transition-all duration-300">
              <CardHeader className="p-0 relative aspect-square overflow-hidden">
                <Image
                  src={product.image.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={product.image.imageHint}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-primary text-background font-bold border-none">{product.category}</Badge>
                </div>
                <button className="absolute top-4 right-4 h-8 w-8 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <Plus className="h-5 w-5" />
                </button>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white tracking-tighter">{product.name}</h3>
                  <div className="flex items-center gap-1 text-secondary">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.slice(0, 2).map((benefit, idx) => (
                    <span key={idx} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-white/5 px-2 py-1 rounded">
                      {benefit}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex items-center justify-between">
                <span className="text-2xl font-black text-primary">{product.price}</span>
                <Button size="icon" className="bg-white/10 hover:bg-primary hover:text-background transition-all">
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
