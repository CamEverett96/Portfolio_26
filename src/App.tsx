import React from 'react';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';
import { HeroSection } from './components/hero/HeroSection';

const MARQUEE_IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif",
  "https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif"
];

// Duplicate for infinite scroll
const MARQUEE_ITEMS = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

function App() {
  return (
    <div className="min-h-screen bg-white relative pb-24">
      
      {/* 3D Hero Section */}
      <HeroSection />

      {/* Infinite Marquee */}
      <section className="w-full mt-16 md:mt-20 mb-16 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {MARQUEE_ITEMS.map((url, idx) => (
            <img 
              key={idx} 
              src={url} 
              alt="Project Demo" 
              className="h-[280px] md:h-[500px] w-auto object-cover mx-3 rounded-2xl shadow-lg flex-shrink-0" 
            />
          ))}
        </div>
      </section>

      {/* Assembled Components */}
      <TestimonialSection />
      <PricingSection />
      <TestimonialCarousel />
      <ProjectsSection />
      <PartnerSection />
      
      <Footer />
      <CopyrightBar />
      <BottomNav />
      
    </div>
  );
}

export default App;
