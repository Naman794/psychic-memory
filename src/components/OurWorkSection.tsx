import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Quote } from 'lucide-react';

const works = [
  {
    id: 'at-home',
    brand: 'At Home',
    videoSrc: 'https://picsum.photos/seed/athome/400/700',
    quote: "Our creators are customers first, and we trust they know what resonates with spooky fans. By giving them ownership of the creative process, we produce content that's authentic and successful for both the brand and our talent partners.",
    author: 'Kelly Linthicum',
    role: 'Manager of Influencer & PR',
    stats: [
      { value: '1.4M', label: 'Total campaign impressions' },
      { value: '7.5%', label: 'Average engagement rate' }
    ]
  },
  {
    id: 'el-pollo-loco',
    brand: 'El Pollo Loco',
    videoSrc: 'https://picsum.photos/seed/elpollo/400/700',
    quote: "Working with CricFluencer allowed us to tap into a completely new demographic. The creators brought our menu items to life in ways we never could have imagined in-house.",
    author: 'Sarah Jenkins',
    role: 'VP of Marketing',
    stats: [
      { value: '2.1M', label: 'Total campaign impressions' },
      { value: '8.2%', label: 'Average engagement rate' }
    ]
  },
  {
    id: 'crumbl',
    brand: 'Crumbl',
    videoSrc: 'https://picsum.photos/seed/crumbl/400/700',
    quote: "The visual nature of our product pairs perfectly with the creators CricFluencer matched us with. The ROI has been phenomenal.",
    author: 'David Chen',
    role: 'Social Media Director',
    stats: [
      { value: '5.5M', label: 'Total campaign impressions' },
      { value: '12.4%', label: 'Average engagement rate' }
    ]
  },
  {
    id: 'tapatio',
    brand: 'Tapatio',
    videoSrc: 'https://picsum.photos/seed/tapatio/400/700',
    quote: "We wanted to reach Gen Z without feeling forced. The authentic content generated through this campaign hit the perfect note.",
    author: 'Maria Rodriguez',
    role: 'Brand Manager',
    stats: [
      { value: '3.2M', label: 'Total campaign impressions' },
      { value: '9.1%', label: 'Average engagement rate' }
    ]
  },
  {
    id: 'habit-burger',
    brand: 'Habit Burger & Grill',
    videoSrc: 'https://picsum.photos/seed/habit/400/700',
    quote: "From strategy to execution, the team delivered. We saw a measurable lift in foot traffic during the campaign period.",
    author: 'James Wilson',
    role: 'Chief Marketing Officer',
    stats: [
      { value: '1.8M', label: 'Total campaign impressions' },
      { value: '6.8%', label: 'Average engagement rate' }
    ]
  }
];

export default function OurWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWork = works[activeIndex];

  return (
    <section className="py-24 bg-[#111] text-white relative overflow-hidden">
      {/* Background texture/pattern */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
          
          {/* Left Column: Brand List */}
          <div className="w-full lg:w-1/3 flex flex-col justify-center">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-8 text-white">Our Work</h3>
            
            <div className="flex flex-col gap-4 mb-12">
              {works.map((work, index) => (
                <button
                  key={work.id}
                  onClick={() => setActiveIndex(index)}
                  className={`text-left text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight transition-all duration-300 ${
                    activeIndex === index ? 'text-white' : 'text-[#444] hover:text-[#888]'
                  }`}
                >
                  {work.brand}
                </button>
              ))}
            </div>

            <a href="#" className="inline-flex items-center gap-2 text-white font-bold text-lg border-b-2 border-white pb-1 w-max hover:opacity-80 transition-opacity">
              View all case studies <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Right Column: Content Display */}
          <div className="w-full lg:w-2/3 flex flex-col md:flex-row gap-6 h-auto md:h-[600px] lg:h-[700px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWork.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col md:flex-row gap-6 w-full h-full"
              >
                {/* Video/Image Container */}
                <div className="w-full md:w-[40%] h-[400px] md:h-full rounded-3xl overflow-hidden relative flex-shrink-0">
                  <img 
                    src={activeWork.videoSrc} 
                    alt={`${activeWork.brand} campaign`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Quote/Stats Card */}
                <div className="w-full md:w-[60%] h-full bg-gradient-to-br from-blue-400 to-blue-700 rounded-3xl p-8 lg:p-12 flex flex-col justify-between">
                  <div>
                    <Quote className="w-16 h-16 text-white mb-6 rotate-180 opacity-90 fill-current" />
                    <p className="text-xl sm:text-2xl lg:text-3xl font-medium leading-snug mb-8">
                      {activeWork.quote}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-end mb-12">
                      <div>
                        <div className="font-bold text-xl">{activeWork.author}</div>
                        <div className="text-white/80">{activeWork.role}</div>
                      </div>
                      <div className="text-2xl font-black tracking-tighter">
                        {activeWork.brand}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 border-t border-white/20 pt-8">
                      {activeWork.stats.map((stat, idx) => (
                        <div key={idx}>
                          <div className="text-5xl sm:text-6xl font-black tracking-tighter mb-2">{stat.value}</div>
                          <div className="text-sm font-medium text-white/90">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
