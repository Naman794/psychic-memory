import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-0 overflow-hidden bg-[#F8FAFC]">
      {/* Subtle background pattern (simulated with a radial gradient for now) */}
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-[45%] pt-10 pb-20 lg:py-20 z-20"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-[85px] font-black text-brand-dark leading-[0.95] tracking-tight mb-8">
              Unforgettable campaigns start with insight.
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-700 mb-10 leading-snug max-w-xl font-medium">
              Influencer marketing built for creators, trusted by brands, and designed for results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-brand-primary text-white px-8 py-4 font-bold text-lg flex items-center justify-center gap-2 transition-colors hover:bg-blue-700"
              >
                Start your campaign <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-transparent text-brand-dark border-2 border-brand-dark px-8 py-4 font-bold text-lg flex items-center justify-center gap-2 transition-colors hover:bg-slate-100"
              >
                Earn as a creator <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Diagonal Cut Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-[55%] h-[500px] lg:h-[800px] relative mt-10 lg:mt-0"
          >
            {/* The diagonal cut effect using clip-path */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)' }}
            >
              <img 
                src="https://picsum.photos/seed/dandelion/1200/1600" 
                alt="Dandelion Field" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
