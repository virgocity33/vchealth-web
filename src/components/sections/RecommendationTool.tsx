
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BrainCircuit, Sparkles, Loader2, CheckCircle2, ChevronRight } from "lucide-react";
import { personalizedRecommendation, type PersonalizedRecommendationOutput } from "@/ai/flows/personalized-supplement-recommendation";

export function RecommendationTool() {
  const [goals, setGoals] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedRecommendationOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goals.trim()) return;

    setLoading(true);
    try {
      const output = await personalizedRecommendation({ healthGoals: goals });
      setResult(output);
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="recommendation" className="py-24 bg-background relative overflow-hidden">
      {/* Visual background element */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary">
          <circle cx="50" cy="50" r="40" fill="none" strokeWidth="0.1" strokeDasharray="1,2" />
          <circle cx="50" cy="50" r="30" fill="none" strokeWidth="0.1" strokeDasharray="1,1" />
        </svg>
      </div>

      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/20 text-primary mb-2">
            <BrainCircuit className="h-8 w-8" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase italic">
            VC <span className="text-primary">AI Advisor</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Tell us your health goals, and our AI will craft a personalized supplement guide just for you.
          </p>
        </div>

        <Card className="bg-card/50 border-white/10 backdrop-blur-xl glow-primary/10">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">What are your health goals?</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    placeholder="e.g. better sleep, muscle growth, more energy..."
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    className="flex-1 bg-white/5 border-white/10 focus:border-primary text-white h-14 text-lg"
                    disabled={loading}
                  />
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="h-14 px-8 font-bold bg-primary text-background hover:bg-secondary glow-primary transition-all disabled:opacity-50"
                    disabled={loading || !goals.trim()}
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>Generate <Sparkles className="ml-2 h-4 w-4" /></>
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {result && (
              <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="h-px bg-white/10 w-full" />
                <div className="grid gap-6">
                  {result.recommendations.map((rec, idx) => (
                    <Card key={idx} className="bg-white/5 border-white/5 hover:bg-white/10 transition-all border-l-4 border-l-primary group">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-xl font-black text-white group-hover:text-primary transition-colors">{rec.name}</CardTitle>
                          <CardDescription className="text-muted-foreground mt-1 italic">{rec.description}</CardDescription>
                        </div>
                        <div className="h-10 w-10 rounded-full border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all">
                          <ChevronRight className="h-5 w-5" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid sm:grid-cols-2 gap-3">
                          {rec.benefits.map((benefit, bIdx) => (
                            <li key={bIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground italic">Recommendations are generated by AI and should be verified with a healthcare professional.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
