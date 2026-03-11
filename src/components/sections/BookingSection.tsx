"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, CalendarDays, User, Mail, CreditCard, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

export function BookingSection() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [packageType, setPackageType] = useState("45min");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate booking process
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Booking Request Sent",
        description: "Check your email for confirmation and payment link.",
      });
    }, 1500);
  };

  return (
    <section id="coaching" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-black uppercase tracking-widest italic">
            <User className="h-4 w-4" />
            Elite 1-on-1 Access
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9]">
            OPTIMIZE YOUR <span className="text-primary italic">PROTOCOL</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
            Personalized guidance to accelerate your 90-day transformation. Get direct answers on your specific plant-based protocol and performance goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Package Selection */}
          <div className="lg:col-span-5 space-y-8">
            <RadioGroup defaultValue="45min" onValueChange={setPackageType} className="grid gap-6">
              <Label
                htmlFor="45min"
                className={`flex flex-col p-6 rounded-3xl border-2 transition-all cursor-pointer ${
                  packageType === "45min" ? "bg-primary/10 border-primary glow-primary/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-2xl font-black text-white italic tracking-tighter uppercase">Deep Dive</span>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Transformation Coaching</p>
                  </div>
                  <RadioGroupItem value="45min" id="45min" className="sr-only" />
                  <span className="text-3xl font-black text-primary italic tracking-tighter">$99</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-sm mb-4">
                  <Clock className="h-4 w-4 text-primary" /> 45 Minutes
                </div>
                <ul className="space-y-2">
                  {["Full Protocol Review", "Custom Meal Strategy", "Supplement Precision"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                      <CheckCircle2 className="h-3 w-3 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </Label>

              <Label
                htmlFor="15min"
                className={`flex flex-col p-6 rounded-3xl border-2 transition-all cursor-pointer ${
                  packageType === "15min" ? "bg-secondary/10 border-secondary glow-accent/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-2xl font-black text-white italic tracking-tighter uppercase">Rapid Check</span>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Protocol Fine-Tuning</p>
                  </div>
                  <RadioGroupItem value="15min" id="15min" className="sr-only" />
                  <span className="text-3xl font-black text-secondary italic tracking-tighter">$39</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-sm mb-4">
                  <Clock className="h-4 w-4 text-secondary" /> 15 Minutes
                </div>
                <ul className="space-y-2">
                  {["Quick Q&A", "Adjustment Advice", "Direct Access"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                      <CheckCircle2 className="h-3 w-3 text-secondary" /> {item}
                    </li>
                  ))}
                </ul>
              </Label>
            </RadioGroup>
          </div>

          {/* Booking Calendar & Form */}
          <Card className="lg:col-span-7 bg-card border-white/5 overflow-hidden rounded-[2.5rem]">
            <CardContent className="p-0">
              <form onSubmit={handleBooking} className="grid md:grid-cols-2">
                <div className="p-8 border-r border-white/5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4 block">Select Date</Label>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="bg-transparent border-none text-white rounded-none p-0"
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                  />
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Available Slots</Label>
                      <Select required>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-xl h-12">
                          <SelectValue placeholder="Pick a time" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-white/10 text-white">
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input required className="bg-white/5 border-white/10 pl-12 h-12 rounded-xl text-white" placeholder="John Doe" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input required type="email" className="bg-white/5 border-white/10 pl-12 h-12 rounded-xl text-white" placeholder="john@example.com" />
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className={`w-full h-16 rounded-2xl font-black text-lg uppercase italic tracking-tighter transition-all ${
                      packageType === "45min" ? "bg-primary text-background hover:bg-secondary glow-primary" : "bg-secondary text-background hover:bg-primary glow-accent"
                    }`}
                    disabled={loading}
                  >
                    {loading ? "Processing..." : `Secure Slot • ${packageType === "45min" ? "$99" : "$39"}`}
                  </Button>
                  <p className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-widest italic flex items-center justify-center gap-2">
                    <CreditCard className="h-3 w-3" /> Secure Payment via Stripe
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
