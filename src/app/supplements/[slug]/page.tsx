
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MM_SUPPLEMENTS } from "@/lib/supplements-data";
import { notFound } from "next/navigation";
import Image from "next/image";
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
        <div className="container max-w-6xl mx-auto px-4">
          <Link 
            href="/#supplements" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Protocols
          </Link>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Image Section */}
            <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/10 glow-primary/10">
              <Image
                src={supplement.image.imageUrl}
                alt={supplement.name}
                fill
                className="object-cover"
                data-ai-hint={supplement.image.imageHint}
              />
              <div className="absolute top-6 left-6">
                <span className="bg-primary text-background font-black text-xs px-4 py-2 rounded-full uppercase tracking-widest shadow-xl">
                  {supplement.category}
                </span>
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">
                  {supplement.name}
                </h1>
                <p className="text-xl text-primary font-bold italic">
                  Premium Quality Recommended
                </p>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                  <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">What it does</h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line space-y-4">
                    {supplement.detailedBenefits}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-white font-bold uppercase tracking-widest text-sm">Key Benefits</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {supplement.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                        <span className="text-sm font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto h-16 px-12 bg-primary text-background font-black text-xl uppercase italic tracking-tighter glow-primary hover:bg-secondary hover:glow-accent transition-all flex items-center justify-center gap-3"
                  asChild
                >
                  <a href={supplement.amazonUrl} target="_blank" rel="noopener noreferrer">
                    View on Amazon <ExternalLink className="h-6 w-6" />
                  </a>
                </Button>
                <p className="text-[10px] text-muted-foreground mt-4 text-center sm:text-left italic">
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
