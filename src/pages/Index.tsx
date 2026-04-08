import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SpaceSection from "@/components/SpaceSection";
import PricingSection from "@/components/PricingSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstagramSection from "@/components/InstagramSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SpaceSection />
      <PricingSection />
      <GallerySection />
      <TestimonialsSection />
      <InstagramSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
