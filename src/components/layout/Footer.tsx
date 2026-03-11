
"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Twitter, Facebook, ArrowUpRight } from "lucide-react";
import { getPlaceholderImage } from "@/lib/placeholder-images";

export function Footer() {
  const logo = getPlaceholderImage("brand-logo");

  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 rounded-xl overflow-hidden border border-primary/20 bg-white/5 p-1">
                <Image
                  src={logo.imageUrl}
                  alt="VC Health Logo"
                  fill
                  className="object-contain"
                  data-ai-hint="logo icon"
                />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                VC <span className="text-primary">HEALTH</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium wellness and performance brand dedicated to providing high-quality, science-backed protocols for the modern high-achiever.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Shop Supplements", "Flash Offers", "AI Advisor", "Philosophy"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center group">
                    {link} <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
            <ul className="space-y-4">
              {["Help Center", "Shipping Policy", "Return Policy", "Contact Us"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Stay Connected</h4>
            <p className="text-sm text-muted-foreground">Subscribe for exclusive early access to program enrollment and supplement drops.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary text-white"
              />
              <button className="bg-primary text-background px-4 py-2 rounded-lg font-bold text-sm hover:bg-secondary transition-all">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} VC Health. All rights reserved. Optimized for performance.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
