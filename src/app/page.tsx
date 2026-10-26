import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustMetrics from "@/components/TrustMetrics";
import AstrologerCarousel from "@/components/AstrologerCarousel";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ChatSection from "@/components/ChatSection";
import InstallSection from "@/components/InstallSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import PWAPrompt from "@/components/PWAPrompt";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Navbar />
      <Hero />
      <TrustMetrics />
      <AstrologerCarousel />
      <Features />
      <HowItWorks />
      <ChatSection />
      <Testimonials />
      <InstallSection />
      <FinalCTA />
      <Footer />
      <PWAPrompt />
    </main>
  );
}
