import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { About } from "@/components/sections/About";
import { BookingSection } from "@/components/sections/BookingSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <BookingSection />
        <Offers />
        <About />
      </main>
      <Footer />
    </div>
  );
}
