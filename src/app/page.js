import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InHouseWorks from "@/components/InHouseWorks";
import GjCollaboration from "@/components/GjCollaboration";
import AboutVision from "@/components/AboutVision";
import FounderSection from "@/components/FounderSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFCFA] text-[#141210]">
      <Navbar />

      <main>
        <Hero />
        <InHouseWorks />
        <GjCollaboration />
        <AboutVision />
        <FounderSection />
        <ContactFooter />
      </main>
    </div>
  );
}
