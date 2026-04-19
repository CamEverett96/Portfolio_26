import React from 'react';
import { Button } from './Button';

export function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up" style={{ animationDelay: '1s' }}>
      <div className="bg-white rounded-full px-2 py-2 pr-2 hidden sm:flex items-center gap-6 shadow-[0_4px_30px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.5)]">
        <div className="pl-6 font-sans text-2xl font-bold tracking-tighter text-[#051A24]">CE</div>
        <Button variant="primary">Start a chat</Button>
      </div>
      
      {/* Mobile-only variant (optional fallback) */}
      <div className="sm:hidden flex">
        <Button variant="primary" className="shadow-[0_4px_30px_rgba(0,0,0,0.15)]">Start a chat</Button>
      </div>
    </div>
  );
}
