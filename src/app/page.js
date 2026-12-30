import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurSolutions from "@/components/OurSolutions";
import PartnerSolutions from "@/components/PartnerSolutions";
import AboutVision from "@/components/AboutVision";
import FounderSection from "@/components/FounderSection";
import RecognitionStrip from "@/components/RecognitionStrip";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <Hero />
        <AboutVision />
        <OurSolutions />
        <PartnerSolutions />
        <FounderSection />
        <RecognitionStrip />
        <ContactFooter />
      </main>
    </div>
  );
}
