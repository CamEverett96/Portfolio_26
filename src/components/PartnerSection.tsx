import React, { useRef, useEffect, useState, type MouseEvent } from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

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

interface MouseTrail {
  id: number;
  x: number;
  y: number;
  imgUrl: string;
  rotation: number;
  createdAt: number;
}

export function PartnerSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation(0.2);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [trails, setTrails] = useState<MouseTrail[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const lastSpawnTime = useRef<number>(0);
  const trailIdCounter = useRef<number>(0);

  useEffect(() => {
    let animationFrame: number;
    const cleanup = () => {
      const currentNow = Date.now();
      setNow(currentNow);
      setTrails(prev => prev.filter(t => currentNow - t.createdAt < 1000));
      animationFrame = requestAnimationFrame(cleanup);
    };
    animationFrame = requestAnimationFrame(cleanup);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const handleMouseMove = (e: MouseEvent) => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 80) return;
    
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const imgUrl = MARQUEE_IMAGES[Math.floor(Math.random() * MARQUEE_IMAGES.length)];
    const rotation = Math.random() * 20 - 10; // -10 to +10
    
    setTrails(prev => [...prev, {
      id: trailIdCounter.current++,
      x,
      y,
      imgUrl,
      rotation,
      createdAt: now
    }]);
    
    lastSpawnTime.current = now;
  };

  return (
    <section className="w-full py-12 px-6">
      <div 
        ref={(node) => {
          // Merge refs safely
          if (containerRef) containerRef.current = node;
          // eslint-disable-next-line react-hooks/immutability
          if (sectionRef) (sectionRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onMouseMove={handleMouseMove}
        className={`relative max-w-7xl mx-auto py-[120px] md:py-48 bg-white rounded-[40px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col items-center justify-center cursor-default transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      >
        {/* Mouse Trails */}
        {trails.map(trail => {
          const age = now - trail.createdAt;
          const progress = Math.min(age / 1000, 1);
          // Easing logic for scale and opacity
          const scale = Math.max(0, 1 - progress);
          const opacity = Math.max(0, 1 - progress * 1.5); // fades faster than scale

          return (
            <img 
              key={trail.id}
              src={trail.imgUrl}
              className="absolute pointer-events-none rounded-xl shadow-lg w-40 h-auto object-cover z-0"
              style={{
                left: trail.x,
                top: trail.y,
                transform: `translate(-50%, -50%) rotate(${trail.rotation}deg) scale(${scale})`,
                opacity: opacity,
                transition: 'none'
              }}
              alt=""
            />
          );
        })}

        <div className="relative z-10 flex flex-col items-center pointer-events-none">
          <h2 className="font-serif text-[48px] md:text-[64px] lg:text-[80px] text-[#0D212C] mb-12 text-center pointer-events-auto">
            Partner with us
          </h2>
          <div className="pointer-events-auto">
            <Button variant="primary" className="flex items-center gap-3 !pl-2 !py-2 !pr-6">
              <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=100" alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
              <span>Start chat with Cameron</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
