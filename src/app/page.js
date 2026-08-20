import Hero from "@/components/home/Hero";
import WellnessCategories from "@/components/icons/WellnessCategories";

import BestSeller from "@/components/home/best-seller/BestSeller";

import TechnologyStrip from "@/components/home/technology/TechnologyStrip";

import InnovativeDosage from "@/components/home/innovative-dosage/InnovativeDosage";

import DiscoverCraft from "@/components/home/discover-craft/DiscoverCraft";

import CustomerTestimonials from "@/components/home/testimonials/CustomerTestimonials";

import VideoSection from "@/components/home/videos/VideoSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFCF9]">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <Hero />


      {/* =====================================================
          WELLNESS CATEGORIES
      ====================================================== */}

      <WellnessCategories />


      {/* =====================================================
          BEST SELLER
      ====================================================== */}

      <BestSeller />


      {/* =====================================================
          TECHNOLOGY STRIP
      ====================================================== */}

      <TechnologyStrip />


      {/* =====================================================
          INNOVATIVE DOSAGE FORMS
      ====================================================== */}

      <InnovativeDosage />


      {/* =====================================================
          DISCOVER OUR CRAFT
      ====================================================== */}

      <DiscoverCraft />


      {/* =====================================================
          CUSTOMER TESTIMONIALS
      ====================================================== */}

      <CustomerTestimonials />


      {/* =====================================================
          VIDEO SECTION
      ====================================================== */}

      <VideoSection />

    </main>
  );
}