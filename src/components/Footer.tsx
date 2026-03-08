import React from 'react';
import { Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Links Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
          <div className="col-span-2 lg:col-span-1">
            <div className="w-10 h-10 bg-white rounded-tl-xl rounded-br-xl flex items-center justify-center text-black font-black text-2xl">
              C
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Products + services</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Full-service programs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Influencer marketing platform</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Social media management</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mavely for Creators</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">For enterprise brands</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Campaign services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Platform access</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our work</a></li>
              <li className="pt-2"><a href="#" className="text-white font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">Book a strategy call <span className="text-lg leading-none">→</span></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">For social media managers</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Social media scheduler</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li className="pt-2"><a href="#" className="text-white font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">Start free trial <span className="text-lg leading-none">→</span></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">For creators</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Join our campaign network</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mavely affiliate program</a></li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:block lg:space-y-8 col-span-2 lg:col-span-1">
            <div>
              <h4 className="font-bold text-lg mb-6">Resources</h4>
              <ul className="space-y-4 text-slate-300 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guides + templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Webinars</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-4 text-slate-300 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">About CricFluencer</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press + media</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-400 font-medium mb-16">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p>© {new Date().getFullYear()} CricFluencer. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.06-.2-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"/></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Massive Logo */}
        <div className="w-full flex justify-center items-center overflow-hidden">
          <div 
            className="text-[12vw] font-black leading-none tracking-tighter"
            style={{
              color: '#000',
              textShadow: '2px 2px 0 #fff, 4px 4px 0 #fff, 6px 6px 0 #fff, 8px 8px 0 #fff, 10px 10px 0 #fff, 12px 12px 0 #fff, 14px 14px 0 #fff',
              WebkitTextStroke: '2px #fff'
            }}
          >
            CricFluencer
          </div>
        </div>

      </div>
    </footer>
  );
}
