import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Doctors } from "@/components/Doctors";
import { LiveQueue } from "@/components/LiveQueue";
import { HowItWorks } from "@/components/HowItWorks";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-base">
      <Navbar />
      <main>
        <Hero />
        <Doctors />
        <LiveQueue />
        <HowItWorks />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
