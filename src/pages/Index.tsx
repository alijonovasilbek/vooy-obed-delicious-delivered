import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import MenuSection from "@/components/MenuSection";
import StatsSection from "@/components/StatsSection";
import SloganSection from "@/components/SloganSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import GlobalWatermark from "@/components/GlobalWatermark";

const Index = () => {
  const { hash } = useLocation();

  // /#faq kabi havolalar boshqa sahifadan kelganda ham kerakli bo'limga o'tsin
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
  <div className="min-h-screen">
    <GlobalWatermark />
    <Header />
    <HeroSection />
    <FeaturesSection />
    <StatsSection />
    {/* <MenuSection /> */}
    <SloganSection />
    <HowItWorksSection />
    <TestimonialsSection />
    <FAQSection />
    <ContactSection />
    <Footer />
  </div>
  );
};

export default Index;
