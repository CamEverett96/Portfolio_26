import React, { useEffect, useRef } from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export function TestimonialSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation(0.2);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current || !imgRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the section is scrolled into view (0 to 1)
      const scrollProgress = 1 - Math.max(0, Math.min(1, (rect.bottom) / (viewportHeight + rect.height)));
      
      // Translate the image: it should start a bit high and end a bit low
      const yOffset = (scrollProgress - 0.5) * 100;

      imgRef.current.style.transform = `translateY(${yOffset}px)`;
    };

    const loop = () => {
      handleScroll();
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section className="w-full pt-20 pb-16 px-6 relative">
      <div 
        ref={(node) => {
          // Merge refs safely
          if (containerRef) containerRef.current = node;
          // eslint-disable-next-line react-hooks/immutability
          if (sectionRef) (sectionRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12"
      >
        <div className={`md:w-1/2 flex flex-col items-start ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <img src="https://assets.website-files.com/6009ec8cda7f305645c9d91b/60107e3243eeab4e41ba96dc_quote-icon.svg" className="w-12 h-12 mb-8" alt="Quote" />
          <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-[#051A24] leading-[1.1] tracking-tight mb-8">
            "I left Apple to build the studio I always wanted to work with."
          </h2>
          <div className="flex items-center gap-4">
            <div>
              <p className="font-semibold text-[#051A24]">Cameron Everett</p>
              <p className="text-[#051A24]/70 text-sm">Founder, Design Director</p>
            </div>
          </div>
        </div>
        
        <div className={`md:w-1/2 w-full flex justify-center md:justify-end ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          <div className="w-full max-w-[400px] aspect-[3/4] rounded-[32px] overflow-hidden relative shadow-xl">
            <img 
              ref={imgRef}
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85" 
              alt="Cameron Everett" 
              className="absolute top-[-10%] w-full h-[120%] object-cover scale-110 grayscale"
              style={{ willChange: 'transform' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
