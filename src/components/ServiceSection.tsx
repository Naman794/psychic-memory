import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, Heart, MessageCircle, Send } from 'lucide-react';

const tabs = [
  { id: 'full-service', label: 'Full-service programs' },
  { id: 'earn', label: 'Earn as a creator' },
  { id: 'software', label: 'Influencer marketing software' },
  { id: 'management', label: 'Social media management' },
];

export default function ServiceSection() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="py-24 bg-[#0055FF] relative overflow-hidden">
      {/* Wavy background pattern - simplified */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: 'repeating-radial-gradient(circle at 0 0, transparent 0, #0055FF 10px, #0044CC 10px, #0044CC 20px)'
      }}></div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
            Go big. We've got you.
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            How brands and creators grow with CricFluencer.
          </p>
        </div>

        {/* Tabs Container */}
        <div className="flex flex-col md:flex-row justify-center items-end">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-6 py-4 text-sm md:text-base font-bold transition-all relative
                  ${isActive ? 'bg-white text-black z-10 rounded-t-xl' : 'bg-transparent text-white hover:bg-white/10 border border-white/20'}
                  ${!isActive && index === 0 ? 'rounded-tl-xl' : ''}
                  ${!isActive && index === tabs.length - 1 ? 'rounded-tr-xl' : ''}
                `}
                style={{
                  marginBottom: isActive ? '-1px' : '0',
                  borderBottom: isActive ? 'none' : ''
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-b-2xl md:rounded-tr-2xl p-8 md:p-16 shadow-2xl relative z-0">
          <AnimatePresence mode="wait">
            {activeTab === 'full-service' && (
              <motion.div
                key="full-service"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-black">
                    Full-service programs
                  </h3>
                  <p className="text-lg md:text-xl text-slate-700 mb-8">
                    Get a team to plan, produce, and manage your creator campaigns.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
                    {[
                      'Strategy built by experts',
                      'Creators sourced and managed',
                      'Top content amplified',
                      'Performance tracked and optimized'
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-[#0055FF] text-white p-0.5 rounded flex-shrink-0">
                          <Check className="w-4 h-4" strokeWidth={3} />
                        </div>
                        <span className="font-medium text-slate-800 leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>

                  <a href="#" className="inline-flex items-center gap-2 text-[#00A3FF] font-bold text-lg hover:gap-3 transition-all border-b-2 border-[#00A3FF] pb-1">
                    Learn more <ArrowRight className="w-5 h-5" />
                  </a>
                </div>

                <div className="relative mt-10 md:mt-0">
                  {/* Main Image Card */}
                  <div className="bg-white rounded-[2rem] p-4 shadow-xl max-w-[320px] mx-auto relative">
                    <img 
                      src="https://picsum.photos/seed/food/400/500" 
                      alt="Campaign content" 
                      className="w-full h-[380px] object-cover rounded-2xl mb-4"
                    />
                    
                    {/* Social Actions */}
                    <div className="flex gap-4 mb-3 px-2">
                      <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                      <MessageCircle className="w-6 h-6 text-slate-800" />
                      <Send className="w-6 h-6 text-slate-800" />
                    </div>
                    <div className="px-2 pb-2">
                      <p className="text-sm"><span className="font-bold text-black">Tasha M.</span> <span className="text-slate-600">Keeping it classic</span></p>
                      <div className="flex gap-2 mt-3">
                        <div className="h-2.5 bg-slate-200 rounded-full w-24"></div>
                        <div className="h-2.5 bg-slate-200 rounded-full w-16"></div>
                      </div>
                    </div>

                    {/* Floating Cards */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="absolute top-12 -left-8 md:-left-16 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100"
                    >
                      <img src="https://picsum.photos/seed/tasha/100/100" className="w-12 h-12 rounded-full object-cover" alt="Profile" />
                      <div>
                        <p className="font-bold text-sm text-black">Tasha M.</p>
                        <div className="h-1.5 w-12 bg-slate-200 rounded-full my-1"></div>
                        <p className="text-xs text-slate-500 font-medium">Female, 38</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="absolute top-24 -right-4 md:-right-10 bg-white px-4 py-3 rounded-2xl shadow-xl border border-slate-100"
                    >
                      <p className="font-black text-2xl text-black">2.8X <span className="text-sm font-medium text-slate-500">ROI</span></p>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="absolute bottom-20 -right-8 md:-right-16 bg-white p-4 rounded-2xl shadow-xl w-48 md:w-56 border border-slate-100"
                    >
                      <p className="text-xs font-bold mb-2 text-black">Sentiment Snapshot</p>
                      <div className="h-20 w-full bg-gradient-to-r from-blue-100 to-blue-400 rounded-xl relative overflow-hidden">
                        {/* Wavy chart line simulation */}
                        <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                          <path d="M0,100 C20,80 40,100 60,60 C80,20 100,40 100,40 L100,100 Z" fill="rgba(0, 85, 255, 0.5)" />
                          <path d="M0,100 C20,80 40,100 60,60 C80,20 100,40 100,40" fill="none" stroke="#0055FF" strokeWidth="3" />
                        </svg>
                        <div className="absolute top-2 right-2 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full text-blue-700 shadow-sm">Positive</div>
                        {/* Dot on line */}
                        <div className="absolute top-[40%] right-[10%] w-3 h-3 bg-[#00A3FF] rounded-full border-2 border-white"></div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
            
            {activeTab !== 'full-service' && (
              <motion.div
                key="other"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-32 text-center"
              >
                <h3 className="text-3xl font-bold text-slate-400">Content for {tabs.find(t => t.id === activeTab)?.label}</h3>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
