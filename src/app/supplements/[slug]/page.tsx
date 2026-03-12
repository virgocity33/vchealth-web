
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MM_SUPPLEMENTS } from "@/lib/supplements-data";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle2, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default async function SupplementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supplement = MM_SUPPLEMENTS.find((s) => s.slug === slug);

  if (!supplement) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-4xl mx-auto px-4">
          <Link 
            href="/supplements" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group uppercase font-black italic tracking-widest text-xs"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Supplements
          </Link>

          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="bg-primary text-background font-black text-[10px] px-4 py-2 rounded-full uppercase tracking-widest shadow-xl italic">
                  {supplement.category}
                </span>
                <span className="bg-white/5 text-primary font-black text-[10px] px-4 py-2 rounded-full uppercase tracking-widest border border-primary/20 italic">
                  Premium Quality
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-[0.9]">
                {supplement.name}
              </h1>
              <p className="text-xl text-muted-foreground font-bold italic">
                Elite performance and systemic resilience.
              </p>
            </div>

            <div className="space-y-12">
              <div className="p-8 md:p-12 rounded-[3rem] bg-white/5 border border-white/10 glow-primary/5">
                <h3 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8 italic border-l-4 border-primary pl-4">Analysis</h3>
                <div className="text-muted-foreground leading-relaxed whitespace-pre-line space-y-6 text-lg font-medium">
                  {supplement.detailedBenefits}
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-white font-black uppercase tracking-[0.2em] text-xs italic">Key Physiological Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {supplement.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-white font-bold italic group">
                      <CheckCircle2 className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-xl tracking-tight uppercase">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-12 border-t border-white/5">
                <div className="flex flex-col sm:flex-row gap-6">
                  <Button 
                    size="lg" 
                    className="flex-1 h-20 px-8 bg-primary text-background font-black text-2xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all flex items-center justify-center gap-4 rounded-2xl"
                    asChild
                  >
                    <a href={supplement.amazonUrl} target="_blank" rel="noopener noreferrer">
                      BUY NOW <ExternalLink className="h-8 w-8" />
                    </a>
                  </Button>
                  
                  {supplement.secondaryAmazonUrl && (
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="flex-1 h-20 px-8 border-2 border-primary/20 text-white font-black text-2xl uppercase italic tracking-tighter hover:bg-primary/10 hover:border-primary transition-all flex items-center justify-center gap-4 rounded-2xl"
                      asChild
                    >
                      <a href={supplement.secondaryAmazonUrl} target="_blank" rel="noopener noreferrer">
                        BUY NOW <ExternalLink className="h-8 w-8" />
                      </a>
                    </Button>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-8 text-center sm:text-left italic uppercase font-bold tracking-widest opacity-50">
                  *As an Amazon Associate I earn from qualifying purchases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
