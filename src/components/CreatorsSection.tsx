import React from 'react';
import { motion } from 'motion/react';

const creators = [
  { name: 'Audrey Ross', handle: '@HOMEWITHAUDREYROSS', tag: 'HOME', img: 'https://picsum.photos/seed/c1/300/400' },
  { name: 'Cj Kirwan', handle: '@CJKIRWAN', tag: 'FITNESS', img: 'https://picsum.photos/seed/c2/300/400' },
  { name: 'Lakisha Grant', handle: '@REALDOLLARDIVA', tags: ['GENERALIST', 'LIFESTYLE'], img: 'https://picsum.photos/seed/c3/400/500', isMain: true },
  { name: 'Taylor Moore', handle: '@TAY_RENAEE', tags: ['LIFESTYLE', 'FASHION'], img: 'https://picsum.photos/seed/c4/300/400' },
  { name: 'Ivan Hall', handle: '@IVANBHALL', tag: 'LIFESTYLE', img: 'https://picsum.photos/seed/c5/300/400' },
];

export default function CreatorsSection() {
  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-dark leading-[0.95] tracking-tight mb-16 max-w-5xl mx-auto">
          You don't need more creators. You need the right ones.
        </h2>

        {/* Horizontal Scroll Container for Mobile, Flex for Desktop */}
        <div className="flex overflow-x-auto pb-10 lg:pb-0 lg:justify-center items-end gap-4 mb-16 h-[400px] lg:h-[500px] snap-x snap-mandatory px-4 lg:px-0 hide-scrollbar">
          {creators.map((creator, idx) => (
            <motion.div 
              key={idx}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col justify-between flex-shrink-0 snap-center
                ${creator.isMain ? 'w-[280px] h-[400px] lg:w-[320px] lg:h-[460px] z-20 shadow-2xl lg:scale-110 mx-2 lg:mx-6' : 'w-[220px] h-[300px] lg:w-[240px] lg:h-[340px] z-10 shadow-xl'}`}
            >
              <div className="relative w-full h-[70%] lg:h-[75%] p-3 lg:p-4">
                {/* Offset background */}
                <div className="absolute inset-3 lg:inset-4 bg-gradient-to-br from-blue-300 to-blue-500 translate-x-2 translate-y-2"></div>
                {/* Main image */}
                <img 
                  src={creator.img} 
                  alt={creator.name} 
                  className="absolute inset-3 lg:inset-4 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] lg:w-[calc(100%-2rem)] lg:h-[calc(100%-2rem)] object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3 lg:p-4 text-left">
                <h3 className={`font-black text-white ${creator.isMain ? 'text-xl lg:text-2xl' : 'text-lg lg:text-xl'} mb-2 lg:mb-4`}>{creator.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-white/80 text-[9px] lg:text-[10px] font-bold tracking-wider truncate mr-2">{creator.handle}</span>
                  <div className="flex gap-1 flex-wrap justify-end">
                    {creator.tag && <span className="border border-white/30 text-white text-[8px] lg:text-[9px] px-1 lg:px-1.5 py-0.5 uppercase tracking-wider">{creator.tag}</span>}
                    {creator.tags && creator.tags.map(t => <span key={t} className="border border-white/30 text-white text-[8px] lg:text-[9px] px-1 lg:px-1.5 py-0.5 uppercase tracking-wider">{t}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium px-4">
          We handpick creators proven to drive sales and brand lift, with brand fit, safety, and past performance checked upfront.
        </p>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
