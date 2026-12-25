import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutVision from "@/components/AboutVision";
import InHouseWorks from "@/components/InHouseWorks";
import GjCollaboration from "@/components/GjCollaboration";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <Hero />
        <AboutVision />
        <InHouseWorks />
        <GjCollaboration />

        {/* Step 3 Placeholder: Founder's Message (#founder) */}
        <section
          id="founder"
          className="scroll-mt-16 bg-white border-t border-slate-200 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              A Message from the Founder
            </h2>
          </div>
        </section>

        {/* Step 3 Placeholder: Contact & Enterprise Footer (#contact) */}
        <section
          id="contact"
          className="scroll-mt-16 bg-slate-50 border-t border-slate-200 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
              Contact Us
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Get in Touch
            </h2>
          </div>
        </section>
      </main>
    </div>
  );
}
