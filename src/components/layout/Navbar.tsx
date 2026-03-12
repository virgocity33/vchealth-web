
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/brand-logo";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Supplements", href: "/supplements" },
  { name: "Coaching", href: "/book" },
  { name: "The Program", href: "/program" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        <Link href="/" className="flex items-center gap-4 group">
          <BrandLogo className="h-14 w-14 sm:h-20 sm:w-20 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white leading-none uppercase italic">
              VC <span className="text-primary">HEALTH</span>
            </span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em] leading-none mt-1.5">
              from BLOAT to the GOAT
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[11px] font-black text-white hover:text-primary transition-colors uppercase tracking-[0.2em] italic"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="default"
            size="sm"
            className="font-black italic glow-primary bg-primary text-background hover:bg-secondary hover:glow-accent transition-all uppercase tracking-tighter px-8 h-12 rounded-2xl"
            asChild
          >
            <Link href="/program">Apply Now</Link>
          </Button>
        </div>

        {/* Mobile Nav Trigger */}
        <button
          className="md:hidden text-white hover:text-primary transition-colors p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-9 w-9" /> : <Menu className="h-9 w-9" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-3xl border-b border-white/10 p-8 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-3xl font-black italic text-white hover:text-primary transition-colors uppercase tracking-tighter"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button
              className="w-full font-black italic bg-primary text-background hover:bg-secondary transition-all py-10 text-2xl uppercase tracking-tighter rounded-3xl shadow-2xl"
              onClick={() => setIsOpen(false)}
              asChild
            >
              <Link href="/program">Claim My Spot</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
