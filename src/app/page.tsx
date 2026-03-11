import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Supplements } from "@/components/sections/Supplements";
import { Offers } from "@/components/sections/Offers";
import { About } from "@/components/sections/About";
import { RecommendationTool } from "@/components/sections/RecommendationTool";
import { BookingSection } from "@/components/sections/BookingSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Supplements />
        <RecommendationTool />
        <BookingSection />
        <Offers />
        <About />
      </main>
      <Footer />
    </div>
  );
}
