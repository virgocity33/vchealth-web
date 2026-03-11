
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingSection } from "@/components/sections/BookingSection";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function BookPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-7xl mx-auto px-4">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group uppercase font-black italic tracking-widest text-xs"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <Suspense fallback={<div className="h-96 flex items-center justify-center text-primary italic font-black">INITIALIZING BOOKING SYSTEM...</div>}>
            <BookingSection />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
