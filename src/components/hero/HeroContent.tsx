import React from 'react';

export function HeroContent() {
  return (
    <div className="relative z-10 w-full h-full flex flex-col items-center text-center justify-center pointer-events-none select-none mix-blend-difference">
      
      {/* Massive seamless typography stack */}
      <h1 className="font-sans text-[56px] sm:text-[80px] md:text-[100px] lg:text-[120px] xl:text-[140px] font-light text-white leading-[1.0] tracking-tighter animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        Cameron Everett
      </h1>
      <h2 className="font-sans text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[90px] font-light text-white leading-[1.0] tracking-tight animate-fade-in-up mt-4 md:mt-8" style={{ animationDelay: '0.2s' }}>
        Full-Stack Dev
      </h2>
      <h3 className="font-sans text-[24px] sm:text-[32px] md:text-[48px] lg:text-[64px] xl:text-[72px] font-light text-white leading-[1.0] tracking-tight animate-fade-in-up flex items-center justify-center mt-2 md:mt-4" style={{ animationDelay: '0.3s' }}>
        <span>Email Campaign Specialist<span className="text-[#E5E5E5] mix-blend-normal">.</span></span>
      </h3>

    </div>
  );
}
