import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutVision from "@/components/AboutVision";
import InHouseWorks from "@/components/InHouseWorks";
import GjCollaboration from "@/components/GjCollaboration";
import FounderSection from "@/components/FounderSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <Hero />
        <AboutVision />
        <InHouseWorks />
        <GjCollaboration />
        <FounderSection />
        <ContactFooter />
      </main>
    </div>
  );
}
