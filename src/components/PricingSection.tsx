import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { Button } from './Button';

export function PricingSection() {
  const { ref: sectionRef, isInView } = useInViewAnimation(0.1);

  return (
    <section ref={sectionRef} className="w-full py-12 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center max-w-5xl mx-auto">
        
        {/* Card 1 (Dark) */}
        <div 
          className={`bg-[#051A24] rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 flex flex-col justify-between transition-all duration-700 shadow-inner ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '100ms' }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-[#F6FCFF] mb-4">Monthly Partnership</h3>
            <p className="text-[#E0EBF0] mb-8 leading-relaxed">
              A dedicated creative design team.<br/>
              You work directly with Cameron.
            </p>
          </div>
          <div>
            <div className="mb-6">
              <span className="text-2xl text-[#F6FCFF]">$500</span>
              <span className="block text-[#E0EBF0] text-sm mt-1">Monthly</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button variant="primary" href="https://halaskastudio.com/book">Start a chat</Button>
              <Button variant="secondary" href="https://halaskastudio.com/book">How it works</Button>
            </div>
          </div>
        </div>

        {/* Card 2 (Light) */}
        <div 
          className={`bg-white rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 flex flex-col justify-between transition-all duration-700 shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-[#0D212C] mb-4">Custom Project</h3>
            <p className="text-[#273C46] mb-8 leading-relaxed">
              Fixed scope, fixed timeline.<br/>
              Same team, same standards.
            </p>
          </div>
          <div>
            <div className="mb-6">
              <span className="text-2xl text-[#0D212C]">$500</span>
              <span className="block text-[#273C46] text-sm mt-1">Minimum</span>
            </div>
            <div>
              <Button variant="tertiary" href="https://halaskastudio.com/book">Start a chat</Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
