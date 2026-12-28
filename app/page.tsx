import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import CollectionSection from "@/components/sections/CollectionSection";
import BrandMarquee from "@/components/sections/BrandMarquee";
import AboutSection from "@/components/sections/AboutSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] text-[#F4F3EF]">
      <Navbar />
      <HeroSection />
      <CollectionSection />
      <BrandMarquee />
      <AboutSection />
      <TestimonialSection />
      <Footer />
    </main>
  );
}
