
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Supplements", href: "#supplements" },
  { name: "Offers", href: "#offers" },
  { name: "About", href: "#about" },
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
        scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <HeartPulse className="h-8 w-8 text-primary group-hover:animate-pulse transition-all duration-300" />
          <span className="text-xl font-extrabold tracking-tighter text-white group-hover:text-primary transition-colors">
            VC <span className="text-primary">HEALTH</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="default"
            size="sm"
            className="font-bold glow-primary bg-primary text-background hover:bg-secondary hover:glow-accent transition-all uppercase tracking-tighter"
            asChild
          >
            <Link href="#recommendation">Get Guide</Link>
          </Button>
        </div>

        {/* Mobile Nav Trigger */}
        <button
          className="md:hidden text-foreground hover:text-primary transition-colors"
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
                className="text-lg font-bold text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button
              className="w-full font-bold bg-primary text-background hover:bg-secondary transition-all py-6"
              onClick={() => setIsOpen(false)}
              asChild
            >
              <Link href="#recommendation">Personalized Guide</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
