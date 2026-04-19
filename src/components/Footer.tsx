import React, { useState, useEffect } from 'react';

export function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) + ' UTC' + (now.getTimezoneOffset() / -60));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-[#f4f4f4] pt-20 pb-4 px-6 md:px-12 flex flex-col relative overflow-hidden mt-20 border-t border-slate-200">
      
      {/* Top Navbar Section */}
      <div className="flex flex-col md:flex-row justify-between w-full z-10 gap-12 md:gap-0">
        
        {/* Left: 4 Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-24 text-sm font-medium text-[#0D212C]">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-widest text-slate-400 uppercase bg-slate-200 px-2 py-0.5 rounded w-fit mb-2">Links</span>
            <a href="#" className="hover:opacity-70 transition-opacity">Home</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Work</a>
            <a href="#" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Contact</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-widest text-slate-400 uppercase bg-slate-200 px-2 py-0.5 rounded w-fit mb-2">Socials</span>
            <a href="#" className="hover:opacity-70 transition-opacity">Email</a>
            <a href="#" className="hover:opacity-70 transition-opacity">LinkedIn</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Whatsapp</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Github</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-widest text-slate-400 uppercase bg-slate-200 px-2 py-0.5 rounded w-fit mb-2">Local Time</span>
            <span className="tabular-nums">{time || 'Loading...'}</span>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-widest text-slate-400 uppercase bg-slate-200 px-2 py-0.5 rounded w-fit mb-2">Version</span>
            <span>2026 © Edition</span>
          </div>
        </div>

        {/* Right: Contact Pills */}
        <div className="flex flex-col sm:flex-row gap-4 h-fit">
          <a href="tel:+1234567890" className="px-6 py-3 rounded-full border border-slate-300 hover:border-[#0D212C] text-[#0D212C] text-sm font-medium transition-colors flex items-center justify-center">
            +1 234 567 890
          </a>
          <a href="mailto:hello@cameroneverett.com" className="px-6 py-3 rounded-full border border-slate-300 hover:border-[#0D212C] text-[#0D212C] text-sm font-medium transition-colors flex items-center justify-center">
            hello@cameroneverett.com
          </a>
        </div>
      </div>



      {/* Massive Typography spanning bottom */}
      <div className="w-full flex justify-center items-end overflow-hidden z-0 select-none pointer-events-none mt-24 md:mt-40">
        <h1 className="text-[20vw] leading-[0.75] font-light tracking-tighter text-[#051A24] uppercase text-center w-full">
          EVERETT
        </h1>
      </div>

    </footer>
  );
}
