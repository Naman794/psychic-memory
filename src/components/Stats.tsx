import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Binoculars, Rocket, Link2, Hexagon } from 'lucide-react';

const stats = [
  { 
    icon: <Binoculars className="w-8 h-8 text-black" />,
    value: 16, 
    suffix: 'M+', 
    description: 'creators analyzed across platforms.' 
  },
  { 
    icon: <Rocket className="w-8 h-8 text-black" />,
    value: 136, 
    suffix: 'B', 
    description: 'annual impressions from scheduled social posts.' 
  },
  { 
    icon: <Link2 className="w-8 h-8 text-black" />,
    value: 1, 
    suffix: 'B+', 
    description: 'Link in Bio transactions tracked.' 
  },
  { 
    icon: <Hexagon className="w-8 h-8 text-black" />,
    value: 2, 
    prefix: '$',
    suffix: 'B+', 
    description: 'in verified influencer-driven purchases.' 
  }
];

function Counter({ from, to, duration, inView }: { from: number, to: number, duration: number, inView: boolean }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * (to - from) + from));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [inView, from, to, duration]);

  return <span>{count}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-b from-blue-200 via-blue-400 to-blue-600" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-7xl lg:text-[80px] font-black text-brand-dark tracking-tight"
          >
            The hype is real.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white p-8 md:p-10 border-4 border-black relative"
              style={{ boxShadow: '12px 12px 0px 0px rgba(0,0,0,1)' }}
            >
              <div className="mb-8">
                {stat.icon}
              </div>
              <div className="text-5xl md:text-6xl font-black text-black tracking-tighter mb-4">
                {stat.prefix}
                <Counter from={0} to={stat.value} duration={2} inView={isInView} />
                {stat.suffix}
              </div>
              <p className="text-lg font-medium text-black leading-snug">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
