import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import EventsSection from "@/components/EventsSection";
import PartnersSection from "@/components/PartnersSection";
import ScrollReveal from "@/components/animations/ScrollReveal";
export default function Home() {
  return (
    <div className="w-full bg-[#0f0f1e] tracking-wide text-white">
      <Navbar />
      <Hero />
      <NewsSection />
      <EventsSection />
      <PartnersSection />
      <Footer />
    </div>
  );
}
