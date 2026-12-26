import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformIndex from "@/components/PlatformIndex";
import GjCollaboration from "@/components/GjCollaboration";
import AboutVision from "@/components/AboutVision";
import FounderSection from "@/components/FounderSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <Hero />
        <PlatformIndex />
        <GjCollaboration />
        <AboutVision />
        <FounderSection />
        <ContactFooter />
      </main>
    </div>
  );
}
