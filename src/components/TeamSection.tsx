import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function TeamSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Diagonal Container */}
        <div 
          className="relative w-full h-[500px] lg:h-[600px] overflow-hidden"
          style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 85%, 0 100%)' }}
        >
          {/* Background Image */}
          <img 
            src="https://picsum.photos/seed/team/1600/900" 
            alt="Team" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/90 via-blue-400/80 to-blue-600/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/80 via-blue-400/70 to-blue-600/80"></div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 lg:p-24">
            <div className="flex justify-end mt-10 lg:mt-0">
              <div className="max-w-md text-right">
                <p className="text-xl lg:text-2xl text-brand-dark font-medium mb-6 lg:mb-8 leading-snug">
                  Our experts plan, run, and optimize influencer campaigns that stand out, scale faster, and win big.
                </p>
                <button className="bg-brand-dark text-white px-6 py-3 lg:px-8 lg:py-4 font-bold text-base lg:text-lg inline-flex items-center gap-2 transition-colors hover:bg-black">
                  Start your campaign <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="mb-10 lg:mb-0">
              <h2 className="text-5xl sm:text-6xl lg:text-[85px] font-black text-brand-dark leading-[0.95] tracking-tight max-w-2xl">
                The team behind your best campaigns.
              </h2>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
