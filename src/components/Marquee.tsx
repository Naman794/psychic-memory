import React from 'react';

const brands = [
  "Lumina", "Apex", "Vanguard", "Nexus", "Zenith", 
  "Horizon", "Aura", "Quantum", "Lumina", "Apex",
  "Vanguard", "Nexus", "Zenith", "Horizon"
];

export default function Marquee() {
  return (
    <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
          Trusted by top brands & creators globally
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        {/* Gradient Masks */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
        
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-black text-slate-300 hover:text-brand-primary transition-colors cursor-default">
                {brand}
              </span>
            </div>
          ))}
        </div>
        
        {/* Duplicate for seamless loop */}
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4 absolute top-0 left-full">
          {brands.map((brand, index) => (
            <div key={`dup-${index}`} className="flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-black text-slate-300 hover:text-brand-primary transition-colors cursor-default">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
