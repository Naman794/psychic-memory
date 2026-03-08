import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F8FAFC]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <span className="font-black text-3xl tracking-tighter text-brand-dark">
              CricFluencer
            </span>
          </div>

          {/* Desktop Nav - Centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1 px-8">
            <div className="flex items-center gap-6 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-slate-200">
              <div className="relative group">
                <button className="flex items-center gap-1 text-brand-dark font-semibold text-sm transition-colors hover:text-brand-primary">
                  For enterprise brands <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-brand-dark font-semibold text-sm transition-colors hover:text-brand-primary">
                  For social media managers <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-brand-dark font-semibold text-sm transition-colors hover:text-brand-primary">
                  For creators <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-brand-dark font-semibold text-sm transition-colors hover:text-brand-primary">
                  Resources <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-6">
            <button className="text-brand-dark font-bold hover:text-brand-primary transition-colors">
              Sign in
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-dark text-white px-6 py-3 font-bold flex items-center gap-2 transition-colors hover:bg-black"
            >
              Get CricFluencer <span className="text-lg leading-none">→</span>
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-dark"
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#F8FAFC] border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <a href="#" className="text-lg font-bold text-brand-dark">For enterprise brands</a>
              <a href="#" className="text-lg font-bold text-brand-dark">For social media managers</a>
              <a href="#" className="text-lg font-bold text-brand-dark">For creators</a>
              <a href="#" className="text-lg font-bold text-brand-dark">Resources</a>
              <div className="h-px bg-slate-200 my-2"></div>
              <button className="text-lg font-bold text-brand-dark text-left">Sign in</button>
              <button className="bg-brand-dark text-white px-6 py-4 font-bold mt-2 flex justify-between items-center">
                Get CricFluencer <span>→</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
