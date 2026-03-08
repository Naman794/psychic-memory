import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function InsightSection() {
  return (
    <section className="flex flex-col lg:flex-row min-h-[800px] bg-[#F8FAFC] border-t border-slate-200">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-24 flex flex-col justify-center relative">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-dark leading-[0.95] tracking-tight mb-8">
            Other brands are guessing.<br />You don't have to.
          </h2>
          <p className="text-xl text-slate-700 mb-10 leading-relaxed font-medium">
            CricFluencer EdgeAI looks at creator behavior, what's trending, and what fans actually engage with, so campaigns are built with confidence.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-brand-primary font-bold text-lg border-b-2 border-brand-primary pb-1 hover:opacity-80 transition-opacity">
            Learn more <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 bg-gradient-to-br from-blue-200 via-blue-400 to-blue-600 relative overflow-hidden min-h-[600px] lg:min-h-auto p-4 sm:p-8">
        {/* Floating Cards Container */}
        <div className="relative w-full h-full max-w-[600px] mx-auto min-h-[500px]">
          
          {/* Top Left Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute top-[5%] sm:top-[10%] left-[5%] sm:left-[10%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20"
          >
            <div className="text-3xl sm:text-4xl font-black text-brand-dark">$391k</div>
            <div className="text-slate-600 font-medium text-sm sm:text-base">GMV</div>
          </motion.div>

          {/* Top Right Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="absolute top-[15%] right-[0%] sm:right-[5%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20"
          >
            <div className="text-2xl sm:text-3xl font-black text-brand-dark">22M <span className="text-lg sm:text-xl font-medium text-slate-600">impressions</span></div>
          </motion.div>

          {/* Center Profile Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="absolute top-[30%] sm:top-[35%] left-[5%] sm:left-[15%] bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 shadow-2xl z-30 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center w-[90%] sm:w-[400px]"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-[#0055FF] flex-shrink-0">
              <img src="https://picsum.photos/seed/creator1/200/200" alt="Creator" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="w-full text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-black text-brand-dark">Ember S.</h3>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                <span className="text-slate-400 font-bold">@</span>
                <div className="h-3 w-20 sm:w-24 bg-slate-200 rounded-full"></div>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <div className="h-3 w-12 sm:w-16 bg-slate-200 rounded-full"></div>
              </div>
              <div className="mt-4">
                <div className="text-sm font-bold text-brand-dark">Top selling categories</div>
                <div className="text-sm text-slate-600">Sports, Lifestyle</div>
              </div>
            </div>
          </motion.div>

          {/* Middle Right Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute top-[55%] sm:top-[45%] right-[-5%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20 hidden sm:block"
          >
            <div className="text-xl sm:text-2xl font-black text-brand-dark">$45k <span className="text-base sm:text-lg font-medium text-slate-600">incentives paid</span></div>
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-[5%] sm:bottom-[10%] left-[0%] sm:left-[5%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20 w-[180px] sm:w-[200px]"
          >
            <div className="font-bold text-brand-dark mb-4 flex items-center gap-2">
              <span className="text-lg">🔗</span> Total sales
            </div>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between"><span className="text-slate-600">Shopify</span><span className="font-bold text-brand-dark">$132k</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Amazon</span><span className="font-bold text-brand-dark">$115k</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Walmart</span><span className="font-bold text-brand-dark">$91k</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Target</span><span className="font-bold text-brand-dark">$55k</span></div>
            </div>
          </motion.div>

          {/* Bottom Middle Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-[15%] sm:bottom-[20%] left-[50%] sm:left-[45%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20"
          >
            <div className="text-2xl sm:text-3xl font-black text-brand-dark">2.8X <span className="text-lg sm:text-xl font-medium text-slate-600">ROI</span></div>
          </motion.div>

          {/* Bottom Right Card (Chart) */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-[0%] sm:bottom-[5%] right-[0%] bg-[#F8FAFC] rounded-2xl p-4 sm:p-6 shadow-xl z-20 w-[200px] sm:w-[240px] overflow-hidden hidden sm:block"
          >
            <div className="font-bold text-brand-dark mb-4 text-sm sm:text-base">Sentiment Snapshot</div>
            <div className="h-20 sm:h-24 w-full relative">
               <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                 <path d="M0,50 Q25,40 50,20 T100,10" fill="none" stroke="#00A3FF" strokeWidth="3" />
                 <path d="M0,50 Q25,40 50,20 T100,10 L100,50 L0,50 Z" fill="url(#grad)" opacity="0.5" />
                 <defs>
                   <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#0055FF" />
                     <stop offset="100%" stopColor="#F8FAFC" />
                   </linearGradient>
                 </defs>
                 <circle cx="50" cy="20" r="4" fill="#00A3FF" stroke="white" strokeWidth="2" />
               </svg>
               <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded text-[10px] sm:text-xs font-bold shadow-sm">Positive</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
