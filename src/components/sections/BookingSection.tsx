"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, CalendarDays, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

export function BookingSection() {
  const searchParams = useSearchParams();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [packageType, setPackageType] = useState("45min");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Set initial date on client to avoid hydration mismatch
    setDate(new Date());

    const pkg = searchParams.get("package");
    if (pkg && (pkg === "45min" || pkg === "15min")) {
      setPackageType(pkg);
    }
  }, [searchParams]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Booking Request Sent",
        description: "Check your email for confirmation and session link.",
      });
    }, 1500);
  };

  return (
    <section className="relative overflow-hidden pb-12">
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest italic">
            <CalendarDays className="h-4 w-4" />
            Elite Scheduling Interface
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">
            SECURE YOUR <span className="text-primary italic">SESSION</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium text-sm sm:text-base">
            Elite 1-on-1 coaching protocol. Reclaim your radical vitality.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Tier Selection - Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-2 italic">1. Select Session Tier</h3>
            <RadioGroup value={packageType} onValueChange={setPackageType} className="grid gap-4">
              <Label
                htmlFor="45min"
                className={`flex flex-col p-6 rounded-[2rem] border-2 transition-all cursor-pointer group ${
                  packageType === "45min" ? "bg-primary/10 border-primary glow-primary/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-xl font-black text-white italic tracking-tighter uppercase">Deep Dive</span>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Full Protocol Review</p>
                  </div>
                  <RadioGroupItem value="45min" id="45min" className="sr-only" />
                  <span className="text-2xl font-black text-primary italic tracking-tighter">$99</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs">
                  <Clock className="h-3 w-3 text-primary" /> 45 Minutes
                </div>
              </Label>

              <Label
                htmlFor="15min"
                className={`flex flex-col p-6 rounded-[2rem] border-2 transition-all cursor-pointer group ${
                  packageType === "15min" ? "bg-secondary/10 border-secondary glow-accent/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-xl font-black text-white italic tracking-tighter uppercase">Rapid Check</span>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Strategy Call</p>
                  </div>
                  <RadioGroupItem value="15min" id="15min" className="sr-only" />
                  <span className="text-2xl font-black text-secondary italic tracking-tighter">$39</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs">
                  <Clock className="h-3 w-3 text-secondary" /> 15 Minutes
                </div>
              </Label>
            </RadioGroup>
            <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white italic">Protocol Assurance</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed uppercase font-bold tracking-wider">
                All sessions are 100% private. We focus on performance optimization to take you from BLOAT to the GOAT.
              </p>
            </div>
          </div>

          {/* Calendar & Details - Right Column */}
          <div className="lg:col-span-8">
            <Card className="bg-card border-white/5 overflow-hidden rounded-[2.5rem] shadow-2xl">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  {/* Calendar Interface */}
                  <div className="p-8 sm:p-10 md:border-r border-white/5 flex flex-col">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary italic mb-8">2. Select Your Date</h3>
                    <div className="flex-grow flex items-center justify-center">
                      <div className="w-full">
                        {date && (
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                          />
                        )}
                        {!date && <div className="h-64 flex items-center justify-center text-primary/30 italic">Loading Calendar...</div>}
                      </div>
                    </div>
                  </div>

                  {/* Submission Form */}
                  <div className="p-8 sm:p-10 bg-white/[0.02] flex flex-col">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary italic mb-8">3. Finalize Details</h3>
                    <form onSubmit={handleBooking} className="space-y-6 flex-grow flex flex-col">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Preferred Time</Label>
                        <Select required>
                          <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-2xl h-14 focus:ring-primary">
                            <SelectValue placeholder="Select a slot" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-white/10 text-white">
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Full Name</Label>
                        <Input required className="bg-white/5 border-white/10 h-14 rounded-2xl text-white focus:ring-primary" placeholder="Elite Athlete" />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Email Address</Label>
                        <Input required type="email" className="bg-white/5 border-white/10 h-14 rounded-2xl text-white focus:ring-primary" placeholder="email@vchealth.com" />
                      </div>

                      <div className="pt-4 mt-auto">
                        <Button 
                          type="submit" 
                          className={`w-full h-16 rounded-[1.5rem] font-black text-lg uppercase italic tracking-tighter transition-all hover:scale-[1.02] active:scale-[0.98] ${
                            packageType === "45min" ? "bg-primary text-background hover:bg-secondary glow-primary" : "bg-secondary text-background hover:bg-primary glow-accent"
                          }`}
                          disabled={loading}
                        >
                          {loading ? "PROCESSING..." : `CONFIRM • ${packageType === "45min" ? "$99" : "$39"}`}
                        </Button>
                        <p className="text-[9px] text-center text-muted-foreground mt-4 font-bold uppercase tracking-widest opacity-40">
                          Secure Stripe Checkout Follows
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}