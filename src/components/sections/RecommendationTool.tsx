"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { personalizedRecommendation, type PersonalizedRecommendationOutput } from "@/ai/flows/personalized-supplement-recommendation";

export function RecommendationTool() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedRecommendationOutput | null>(null);

  // Handle incoming queries from other pages (like the homepage)
  useEffect(() => {
    const query = searchParams.get("symptoms");
    if (query && pathname === "/supplements") {
      setSymptoms(query);
      runDiagnosis(query);
    }
  }, [searchParams, pathname]);

  const runDiagnosis = async (queryText: string) => {
    setLoading(true);
    try {
      const output = await personalizedRecommendation({ symptoms: queryText });
      setResult(output);
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    if (pathname === "/") {
      // Redirect to supplements page with query
      router.push(`/supplements?symptoms=${encodeURIComponent(symptoms)}`);
    } else {
      // Run diagnosis locally on the supplements page
      runDiagnosis(symptoms);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative z-10">
      <Card className="bg-card/50 border-white/10 backdrop-blur-xl glow-primary/10">
        <CardContent className="p-4 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">What are you experiencing?</label>
              <div className="space-y-4">
                <Textarea
                  placeholder="Describe your brain fog, low energy, mystery symptoms... our AI will find the right protocol for you."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="bg-white/5 border-white/10 focus:border-primary text-white text-base sm:text-lg min-h-[120px] rounded-2xl"
                  disabled={loading}
                />
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 font-black bg-primary text-background hover:bg-secondary glow-primary transition-all disabled:opacity-50 uppercase italic tracking-tighter"
                  disabled={loading || !symptoms.trim()}
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>Run Protocol Advisor <Sparkles className="ml-2 h-4 w-4" /></>
                  )}
                </Button>
              </div>
            </div>
          </form>

          {result && pathname === "/supplements" && (
            <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="h-px bg-white/10 w-full" />
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10 text-primary-foreground/90 text-xs sm:text-sm">
                <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                <p className="italic font-bold">Suggested Solutions for your Protocol:</p>
              </div>
              <div className="grid gap-6">
                {result.recommendations.map((rec, idx) => (
                  <Card key={idx} className="bg-white/5 border-white/5 hover:bg-white/10 transition-all border-l-4 border-l-primary overflow-hidden">
                    <div className="p-6">
                      <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{rec.name}</h3>
                      <div className="text-muted-foreground mt-4 leading-relaxed text-sm sm:text-base space-y-4">
                        <p>{rec.reason}</p>
                      </div>
                      <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/5 text-[11px] sm:text-xs text-primary italic font-medium">
                        <strong>Protocol Note:</strong> {rec.dosageNote}
                      </div>
                      <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                        {rec.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-center gap-2 text-[11px] sm:text-sm text-muted-foreground font-bold italic">
                            <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-primary shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
