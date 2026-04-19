import React from 'react';
import { HeroContent } from './HeroContent';
import { Globe, MessageCircle, ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-[#E5E5E5] flex flex-col z-10 overflow-hidden">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-[#E5E5E5]">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover mix-blend-multiply"
        >
          <source src="https://azizkhaldi.com/_next/static/media/glassyObj.3c74f580.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Top Nav & CTA */}
      <nav className="absolute top-0 w-full flex justify-between items-center px-8 md:pl-24 md:pr-12 py-8 z-20 pointer-events-none mix-blend-difference text-white">
        <div className="font-bold text-2xl tracking-tighter md:hidden">CE</div>
        <div className="flex items-center justify-end w-full md:w-auto gap-8 pointer-events-auto">
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:opacity-70 transition-opacity">Home</a>
            <a href="#" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Works</a>
          </div>
          <div className="flex items-center gap-2 mix-blend-normal">
            <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black/80 transition-colors">
              Contact
            </button>
            <button className="bg-black text-white w-11 h-11 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Left Frame: Logo, Line, and Socials */}
      <div className="absolute left-8 bottom-8 top-8 hidden md:flex flex-col items-center justify-between z-20 mix-blend-difference text-white">
        
        {/* Top: Logo */}
        <div className="font-bold text-2xl tracking-tighter mt-1">CE</div>

        {/* Middle: Decorative Line */}
        <div className="w-[1px] h-40 bg-white/40 my-auto relative after:absolute after:w-1.5 after:h-1.5 after:bg-white after:rounded-full after:-left-[2.5px] after:-top-[3px] before:absolute before:w-1.5 before:h-1.5 before:bg-white before:rounded-full before:-left-[2.5px] before:-bottom-[3px]"></div>
        
        {/* Bottom: Social Icons */}
        <div className="flex flex-col gap-6 items-center">
          {/* LinkedIn SVG */}
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          {/* WhatsApp / Message SVG */}
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          </a>
          {/* GitHub SVG */}
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
        </div>
      </div>

      {/* Right Frame: Rotated Micro-Metrics */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center z-20 mix-blend-difference text-white pointer-events-none origin-center rotate-90 whitespace-nowrap">
        <p className="text-[11px] tracking-[0.25em] font-medium uppercase flex items-center gap-4">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          5 Years Experience
        </p>
      </div>

      {/* Center Content */}
      <HeroContent />

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 mix-blend-difference text-white pointer-events-none">
        <p className="text-sm font-medium animate-pulse">scroll down</p>
      </div>

    </section>
  );
}
