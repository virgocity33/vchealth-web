
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BrainCircuit, Sparkles, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { personalizedRecommendation, type PersonalizedRecommendationOutput } from "@/ai/flows/personalized-supplement-recommendation";

export function RecommendationTool() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedRecommendationOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    try {
      const output = await personalizedRecommendation({ symptoms });
      setResult(output);
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="recommendation" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary">
          <circle cx="50" cy="50" r="40" fill="none" strokeWidth="0.05" />
          <path d="M50 10 L50 90 M10 50 L90 50" strokeWidth="0.05" />
        </svg>
      </div>

      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/20 text-primary mb-2">
            <BrainCircuit className="h-8 w-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
            VC <span className="text-primary">AI Advisor</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Describe your symptoms or health goals, and our AI will suggest supplements based on high-quality wellness protocols.
          </p>
        </div>

        <Card className="bg-card/50 border-white/10 backdrop-blur-xl glow-primary/10">
          <CardContent className="p-4 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">What are you experiencing?</label>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Describe your brain fog, low energy, mystery symptoms..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="bg-white/5 border-white/10 focus:border-primary text-white text-base sm:text-lg min-h-[120px] rounded-2xl"
                    disabled={loading}
                  />
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-14 font-bold bg-primary text-background hover:bg-secondary glow-primary transition-all disabled:opacity-50"
                    disabled={loading || !symptoms.trim()}
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>Get Recommendations <Sparkles className="ml-2 h-4 w-4" /></>
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {result && (
              <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="h-px bg-white/10 w-full" />
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/10 text-primary-foreground/90 text-xs sm:text-sm">
                  <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                  <p className="italic">AI generated guidance based on wellness protocols. Always start slow and consult a doctor.</p>
                </div>
                <div className="grid gap-6">
                  {result.recommendations.map((rec, idx) => (
                    <Card key={idx} className="bg-white/5 border-white/5 hover:bg-white/10 transition-all border-l-4 border-l-primary overflow-hidden">
                      <CardHeader className="p-6">
                        <CardTitle className="text-xl font-black text-white">{rec.name}</CardTitle>
                        <CardDescription className="text-muted-foreground mt-2 leading-relaxed text-sm sm:text-base">{rec.reason}</CardDescription>
                      </CardHeader>
                      <CardContent className="px-6 pb-6 space-y-4">
                        <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] sm:text-xs text-primary italic">
                          <strong>Note:</strong> {rec.dosageNote}
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-3">
                          {rec.benefits.map((benefit, bIdx) => (
                            <li key={bIdx} className="flex items-center gap-2 text-[11px] sm:text-sm text-muted-foreground">
                              <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 text-primary shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
