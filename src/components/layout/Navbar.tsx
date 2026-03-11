
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getPlaceholderImage } from "@/lib/placeholder-images";

const navItems = [
  { name: "Home", href: "/#home" },
  { name: "Supplements", href: "/#supplements" },
  { name: "The Program", href: "/#offers" },
  { name: "Philosophy", href: "/#about" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logo = getPlaceholderImage("brand-logo");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4 sm:px-8",
        scrolled ? "bg-background/90 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 sm:h-14 sm:w-14 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={logo.imageUrl}
              alt="VC Health Logo"
              fill
              className="object-contain"
              priority
              data-ai-hint="brand logo"
              onError={(e) => {
                // Fallback if logo.png doesn't exist yet
                (e.target as any).src = "https://picsum.photos/seed/vclogo/200/200";
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-white leading-none uppercase italic">
              VC <span className="text-primary">HEALTH</span>
            </span>
            <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-[0.2em] leading-none mt-1">
              from BLOAT to the GOAT
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[10px] font-black text-white hover:text-primary transition-colors uppercase tracking-[0.2em] italic"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="default"
            size="sm"
            className="font-black italic glow-primary bg-primary text-background hover:bg-secondary hover:glow-accent transition-all uppercase tracking-tighter px-6 h-10"
            asChild
          >
            <Link href="/#offers">Apply Now</Link>
          </Button>
        </div>

        {/* Mobile Nav Trigger */}
        <button
          className="md:hidden text-white hover:text-primary transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b border-white/10 p-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-2xl font-black italic text-white hover:text-primary transition-colors uppercase tracking-tighter"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button
              className="w-full font-black italic bg-primary text-background hover:bg-secondary transition-all py-8 text-xl uppercase tracking-tighter"
              onClick={() => setIsOpen(false)}
              asChild
            >
              <Link href="/#offers">Claim My Spot</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
