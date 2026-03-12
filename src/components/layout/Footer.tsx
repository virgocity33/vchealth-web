
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { getPlaceholderImage } from "@/lib/placeholder-images";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  const logoPlaceholder = getPlaceholderImage("brand-logo");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-primary/20 bg-white/5">
                <Image
                  src={logoPlaceholder.imageUrl}
                  alt="VC Health Logo"
                  fill
                  className="object-cover"
                  data-ai-hint={logoPlaceholder.imageHint}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                  VC <span className="text-primary">HEALTH</span>
                </span>
                <span className="text-[9px] font-bold text-primary uppercase tracking-widest leading-none mt-1">
                  from BLOAT to the GOAT
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs font-medium">
              Elite performance and wellness brand. We provide the protocols and high-purity supplements used by high-achievers to reclaim their vitality.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-white/5">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-white/5">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-white/5">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-5">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">Home</Link></li>
              <li><Link href="/supplements" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">Supplements</Link></li>
              <li><Link href="/book" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">1-on-1 Coaching</Link></li>
              <li><Link href="/program" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">The Program</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Protocol Hub</h4>
            <ul className="space-y-5">
              <li><Link href="/supplements" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">All Protocols</Link></li>
              <li><Link href="/book" className="text-sm text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider italic">Contact Us</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">VIP Access</h4>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">Join our private list for exclusive protocol updates and supplement availability.</p>
            <div className="space-y-3">
              <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent px-4 py-2 text-sm w-full focus:outline-none text-white font-medium"
                />
                <button className="bg-primary text-background px-6 py-2 rounded-xl font-black text-xs hover:bg-secondary transition-all uppercase italic tracking-tighter">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            © {year ?? '...'} VC HEALTH. OPTIMIZED FOR ELITE PERFORMANCE.
          </p>
          <div className="flex gap-10">
            <Link href="#" className="text-[10px] text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-bold">Privacy</Link>
            <Link href="#" className="text-[10px] text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-bold">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
