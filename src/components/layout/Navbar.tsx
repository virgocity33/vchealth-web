
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getPlaceholderImage } from "@/lib/placeholder-images";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Supplements", href: "#supplements" },
  { name: "The Program", href: "#offers" },
  { name: "Philosophy", href: "#about" },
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
        scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-xl overflow-hidden border border-primary/20 bg-white/5 p-1 transition-transform duration-300 group-hover:scale-110">
            <Image
              src={logo.imageUrl}
              alt="VC Health Logo"
              fill
              className="object-contain"
              data-ai-hint="logo icon"
            />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white group-hover:text-primary transition-colors italic uppercase">
            VC <span className="text-primary">HEALTH</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs font-black text-white hover:text-primary transition-colors uppercase tracking-widest italic"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="default"
            size="sm"
            className="font-black italic glow-primary bg-primary text-background hover:bg-secondary hover:glow-accent transition-all uppercase tracking-tighter px-6"
            asChild
          >
            <Link href="#offers">Apply Now</Link>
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
        <div className="md:hidden absolute top-full left-0 right-0 bg-card border-b border-border p-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-lg font-black italic text-white hover:text-primary transition-colors py-2 uppercase tracking-tighter"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button
              className="w-full font-black italic bg-primary text-background hover:bg-secondary transition-all py-6 uppercase"
              onClick={() => setIsOpen(false)}
              asChild
            >
              <Link href="#offers">Claim My Spot</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
