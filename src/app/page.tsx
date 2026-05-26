import Navbar from "@/components/Navbar";
import HeroAnimation from "@/components/HeroAnimation";
import FeatureFlow from "@/components/FeatureFlow";
import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <Navbar />

      {/* Hero Section with Cinematic Animation */}
      <HeroAnimation />

      {/* Trust Section / Logos Placeholder */}
      <section className="py-20 border-y border-white/5 bg-black">
        <div className="container mx-auto px-6">
          <p className="text-center text-white/30 text-xs font-bold uppercase tracking-[0.3em] mb-12">Trusted by scaling brands</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale saturate-0">
            <div className="text-2xl font-bold">LEGACY</div>
            <div className="text-2xl font-bold">STRATOS</div>
            <div className="text-2xl font-bold">NEXUS</div>
            <div className="text-2xl font-bold">VELOCITY</div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <FeatureFlow />
      <CaseStudies />
      <About />
      <Booking />
      <Footer />
    </main>
  );
}
