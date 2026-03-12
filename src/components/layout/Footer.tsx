
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-background border-t border-white/5 pt-28 pb-12">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="space-y-10">
            <Link href="/" className="flex items-center gap-5 group">
              <BrandLogo className="h-20 w-20" />
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter text-white uppercase italic">
                  VC <span className="text-primary">HEALTH</span>
                </span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none mt-2">
                  from BLOAT to the GOAT
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs font-medium">
              Elite performance and wellness. We provide the protocols used by high-achievers to reclaim their radical vitality.
            </p>
            <div className="flex gap-5">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <Link key={i} href="#" className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-white/5 glow-primary/0 hover:glow-primary/20">
                  <Icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-10 italic">Command Center</h4>
            <ul className="space-y-6">
              {["Home", "Supplements", "Coaching", "The Program"].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} 
                    className="text-xs text-muted-foreground hover:text-primary transition-colors font-black uppercase tracking-widest italic"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-10 italic">Protocol Access</h4>
            <ul className="space-y-6">
              <li><Link href="/supplements" className="text-xs text-muted-foreground hover:text-primary transition-colors font-black uppercase tracking-widest italic">All Protocols</Link></li>
              <li><Link href="/book" className="text-xs text-muted-foreground hover:text-primary transition-colors font-black uppercase tracking-widest italic">Apply for 1-on-1</Link></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-10 italic">Elite Newsletter</h4>
            <p className="text-xs text-muted-foreground leading-relaxed font-bold uppercase tracking-wider">Join for exclusive protocol updates.</p>
            <div className="flex gap-3 p-2 bg-white/5 border border-white/10 rounded-2xl focus-within:border-primary/50 transition-colors">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent px-4 py-3 text-xs w-full focus:outline-none text-white font-black uppercase tracking-widest italic"
              />
              <button className="bg-primary text-background px-8 py-3 rounded-xl font-black text-xs hover:bg-secondary transition-all uppercase italic tracking-tighter">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em]">
            © {year ?? '...'} VC HEALTH. NO EXCUSES. JUST PERFORMANCE.
          </p>
          <div className="flex gap-12">
            <Link href="#" className="text-[10px] text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.2em] font-black italic">Privacy</Link>
            <Link href="#" className="text-[10px] text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.2em] font-black italic">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
