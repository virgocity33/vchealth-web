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
import { Clock, User, Mail, CreditCard, CheckCircle2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

export function BookingSection() {
  const searchParams = useSearchParams();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [packageType, setPackageType] = useState("45min");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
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
        description: "Check your email for confirmation and payment link.",
      });
    }, 1500);
  };

  return (
    <section className="relative overflow-hidden pb-12">
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest italic">
            <Sparkles className="h-4 w-4" />
            Priority Access Protocol
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">
            SECURE YOUR <span className="text-primary italic underline decoration-primary/30 underline-offset-8">SESSION</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium text-sm sm:text-base">
            Select your preferred tier and pick a day from the grid below to lock in your elite performance consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Package & Time */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">1. Select Tier</Label>
              <RadioGroup value={packageType} onValueChange={setPackageType} className="grid gap-4">
                <Label
                  htmlFor="45min"
                  className={`flex flex-col p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${
                    packageType === "45min" ? "bg-primary/10 border-primary glow-primary/20" : "bg-card border-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <span className="text-xl font-black text-white italic tracking-tighter uppercase">Deep Dive</span>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Transformation</p>
                    </div>
                    <RadioGroupItem value="45min" id="45min" className="sr-only" />
                    <span className="text-2xl font-black text-primary italic tracking-tighter">$99</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs mb-4">
                    <Clock className="h-3 w-3 text-primary" /> 45 Minutes
                  </div>
                  <ul className="space-y-2">
                    {["Full Protocol Review", "Supplement Precision", "Meal Strategy"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        <CheckCircle2 className="h-2.5 w-2.5 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                </Label>

                <Label
                  htmlFor="15min"
                  className={`flex flex-col p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${
                    packageType === "15min" ? "bg-secondary/10 border-secondary glow-accent/20" : "bg-card border-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <span className="text-xl font-black text-white italic tracking-tighter uppercase">Rapid Check</span>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Fine-Tuning</p>
                    </div>
                    <RadioGroupItem value="15min" id="15min" className="sr-only" />
                    <span className="text-2xl font-black text-secondary italic tracking-tighter">$39</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs mb-4">
                    <Clock className="h-3 w-3 text-secondary" /> 15 Minutes
                  </div>
                  <ul className="space-y-2">
                    {["Protocol Adjustment", "Symptom Review"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        <CheckCircle2 className="h-2.5 w-2.5 text-secondary" /> {item}
                      </li>
                    ))}
                  </ul>
                </Label>
              </RadioGroup>
            </div>
          </div>

          {/* Right Side: Calendar & Final Form */}
          <div className="lg:col-span-8">
            <Card className="bg-card border-white/5 overflow-hidden rounded-[2.5rem] shadow-2xl">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  {/* Calendar Column */}
                  <div className="p-8 sm:p-10 md:border-r border-white/5">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-8 block text-center md:text-left">2. Pick Your Day</Label>
                    <div className="flex justify-center">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                        className="w-full max-w-[320px]"
                      />
                    </div>
                  </div>

                  {/* Form Column */}
                  <div className="p-8 sm:p-10 bg-white/[0.02]">
                    <form onSubmit={handleBooking} className="space-y-8">
                      <div className="space-y-6">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block text-center md:text-left">3. Final Details</Label>
                        
                        <div className="space-y-2">
                          <Label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Preferred Time</Label>
                          <Select required>
                            <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-2xl h-14 focus:ring-primary">
                              <SelectValue placeholder="Select a time slot" />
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
                          <div className="relative">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input required className="bg-white/5 border-white/10 pl-14 h-14 rounded-2xl text-white focus:ring-primary focus:border-primary" placeholder="Enter your name" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-[10px] font-bold uppercase tracking-widest text-white/50 ml-1">Email Address</Label>
                          <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input required type="email" className="bg-white/5 border-white/10 pl-14 h-14 rounded-2xl text-white focus:ring-primary focus:border-primary" placeholder="Enter your email" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4 pt-4">
                        <Button 
                          type="submit" 
                          className={`w-full h-16 rounded-[1.5rem] font-black text-lg uppercase italic tracking-tighter transition-all hover:scale-[1.02] active:scale-[0.98] ${
                            packageType === "45min" ? "bg-primary text-background hover:bg-secondary glow-primary" : "bg-secondary text-background hover:bg-primary glow-accent"
                          }`}
                          disabled={loading}
                        >
                          {loading ? "PROCESSING..." : `CONFIRM BOOKING • ${packageType === "45min" ? "$99" : "$39"}`}
                        </Button>
                        <div className="flex items-center justify-center gap-3 opacity-60">
                          <CreditCard className="h-4 w-4" />
                          <p className="text-[10px] font-bold uppercase tracking-widest italic">Encrypted Stripe Checkout</p>
                        </div>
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
