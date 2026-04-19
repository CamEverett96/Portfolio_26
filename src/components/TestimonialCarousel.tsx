import React, { useEffect, useState, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const TESTIMONIALS = [
  {
    text: "With very little guidance team delivered designs that were consistently spot on...",
    name: "Marcus Anderson",
    role: "CEO, Data.storage",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=50"
  },
  {
    text: "Cameron led the creation of our best fundraising deck to date!...",
    name: "alexwu",
    role: "Founder, Nexgate",
    avatar: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=50"
  },
  {
    text: "Working with Cameron transformed our product vision...",
    name: "James Mitchell",
    role: "VP Product, LaunchPad",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=50"
  },
  {
    text: "The design quality exceeded our expectations...",
    name: "Rachel Foster",
    role: "Co-founder, Nexus Labs",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=50"
  },
  {
    text: "Incredible work from start to finish...",
    name: "David Zhang",
    role: "Head of Design, Paradigm Labs",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=50"
  }
];

// Tripled for infinite cloning effect smoothly
const CAROUSEL_ITEMS = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

export function TestimonialCarousel() {
  const { ref: sectionRef, isInView } = useInViewAnimation(0.1);
  const [currentIndex, setCurrentIndex] = useState(TESTIMONIALS.length);
  const [isHovering, setIsHovering] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    setIsTransitioning(prevIsTransitioning => {
      if (prevIsTransitioning) return true;
      setCurrentIndex(prev => prev + 1);
      return true;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setIsTransitioning(prevIsTransitioning => {
      if (prevIsTransitioning) return true;
      setCurrentIndex(prev => prev - 1);
      return true;
    });
  }, []);

  useEffect(() => {
    let interval: number;
    if (!isHovering) {
      interval = window.setInterval(nextSlide, 3000);
    }
    return () => clearInterval(interval);
  }, [isHovering, nextSlide]);

  const handleTransitionEnd = () => {
    setIsTransitioning(false);
    
    // Jump if out of bounds safely (infinite logic)
    if (currentIndex >= TESTIMONIALS.length * 2) {
      setCurrentIndex(TESTIMONIALS.length);
    } else if (currentIndex < TESTIMONIALS.length) {
      setCurrentIndex(TESTIMONIALS.length * 2 - 1);
    }
  };

  return (
    <section ref={sectionRef} className="w-full py-20 overflow-hidden">
      <div 
        className={`md:max-w-4xl mx-auto md:ml-auto md:mr-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between px-6 md:px-0 transition-opacity duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '100ms' }}
      >
        <h2 className="text-[32px] md:text-[40px] lg:text-[44px] text-[#0D212C] tracking-tight whitespace-nowrap mb-4 sm:mb-0">
          What <span className="font-serif">builders</span> say
        </h2>
        <div className="flex items-center gap-2 text-[#0D212C] font-medium">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-black text-black" />
            ))}
          </div>
          <span>Clutch 5/5</span>
        </div>
      </div>

      <div 
        className="relative w-full"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Navigation Buttons */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center justify-between z-10 hidden md:flex w-[calc(100%-3rem)] pointer-events-none">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center bg-white pointer-events-auto hover:bg-slate-50 transition-colors shadow-sm ml-auto mr-4"
          >
            <ChevronLeft className="w-6 h-6 text-[#0D212C]" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center bg-white pointer-events-auto hover:bg-slate-50 transition-colors shadow-sm"
          >
            <ChevronRight className="w-6 h-6 text-[#0D212C]" />
          </button>
        </div>

        {/* Carousel Tracks */}
        <div className="px-6 md:px-0 overflow-visible">
          <div 
            className="flex transition-transform duration-800 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ 
              transform: `translateX(calc(-${currentIndex * (427.5 + 24)}px + 24px))`, 
              gap: '24px', 
              transition: isTransitioning ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none'
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {CAROUSEL_ITEMS.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex-shrink-0 w-full sm:w-[calc(100vw-48px)] md:w-[427.5px] bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 flex flex-col justify-between ${idx === currentIndex ? 'opacity-100 scale-100' : 'opacity-70 scale-95'} transition-all duration-800`}
              >
                <div>
                  <svg className="w-8 h-8 text-[#0D212C] mb-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-base text-[#0D212C] leading-relaxed mb-10">"{item.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-sm text-[#0D212C]">{item.name}</h4>
                    <p className="text-sm text-[#273C46] flex items-center gap-1">
                      <span className="text-slate-400">↳</span> {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
