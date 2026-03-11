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
import { Clock, User, Mail, CreditCard, CheckCircle2 } from "lucide-react";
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
    <section className="relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-[0.9]">
            SECURE YOUR <span className="text-primary italic">SESSION</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
            Select your preferred time slot and complete your booking to lock in your elite performance consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
          {/* Package Selection */}
          <div className="lg:col-span-4 space-y-6">
            <RadioGroup value={packageType} onValueChange={setPackageType} className="grid gap-4">
              <Label
                htmlFor="45min"
                className={`flex flex-col p-5 rounded-[2rem] border-2 transition-all cursor-pointer ${
                  packageType === "45min" ? "bg-primary/10 border-primary glow-primary/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <span className="text-xl font-black text-white italic tracking-tighter uppercase">Deep Dive</span>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Transformation</p>
                  </div>
                  <RadioGroupItem value="45min" id="45min" className="sr-only" />
                  <span className="text-2xl font-black text-primary italic tracking-tighter">$99</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs mb-3">
                  <Clock className="h-3 w-3 text-primary" /> 45 Mins
                </div>
                <ul className="space-y-1">
                  {["Full Protocol Review", "Supplement Precision"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                      <CheckCircle2 className="h-2.5 w-2.5 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </Label>

              <Label
                htmlFor="15min"
                className={`flex flex-col p-5 rounded-[2rem] border-2 transition-all cursor-pointer ${
                  packageType === "15min" ? "bg-secondary/10 border-secondary glow-accent/20" : "bg-card border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <span className="text-xl font-black text-white italic tracking-tighter uppercase">Rapid Check</span>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Fine-Tuning</p>
                  </div>
                  <RadioGroupItem value="15min" id="15min" className="sr-only" />
                  <span className="text-2xl font-black text-secondary italic tracking-tighter">$39</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold italic text-xs mb-3">
                  <Clock className="h-3 w-3 text-secondary" /> 15 Mins
                </div>
                <ul className="space-y-1">
                  {["Adjustment Advice", "Direct Access"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                      <CheckCircle2 className="h-2.5 w-2.5 text-secondary" /> {item}
                    </li>
                  ))}
                </ul>
              </Label>
            </RadioGroup>
          </div>

          {/* Booking Calendar & Form */}
          <Card className="lg:col-span-8 bg-card border-white/5 overflow-hidden rounded-[2.5rem]">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                <div className="p-6 sm:p-8 md:border-r border-white/5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6 block">Select Date</Label>
                  <div className="w-full">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                    />
                  </div>
                </div>
                <div className="p-6 sm:p-8 bg-white/[0.02]">
                  <form onSubmit={handleBooking} className="space-y-6">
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
                          <Input required className="bg-white/5 border-white/10 pl-12 h-12 rounded-xl text-white focus:border-primary" placeholder="John Doe" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input required type="email" className="bg-white/5 border-white/10 pl-12 h-12 rounded-xl text-white focus:border-primary" placeholder="john@example.com" />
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
                      {loading ? "Processing..." : `Book Session • ${packageType === "45min" ? "$99" : "$39"}`}
                    </Button>
                    <p className="text-[9px] text-muted-foreground text-center font-bold uppercase tracking-widest italic flex items-center justify-center gap-2">
                      <CreditCard className="h-3 w-3" /> Encrypted Stripe Checkout
                    </p>
                  </form>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
