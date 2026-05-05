import React from 'react';
import { UtensilsCrossed, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/5 bg-deep-black">
      <div className="container max-w-7xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center gap-6 mb-12">
            <div className="w-16 h-16 glass-gold rounded-full flex items-center justify-center text-gold mb-2">
              <UtensilsCrossed size={32} />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-display tracking-widest uppercase mb-2">Bihari <span className="text-gold">Baithak</span></h2>
              <p className="text-white/30 text-xs uppercase tracking-[0.4em]">Culinary Excellence in Patna</p>
            </div>
        </div>

        <div className="flex gap-8 mb-16">
          <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-gold transition-colors">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-gold transition-colors">
            <Facebook size={18} />
          </a>
          <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-gold transition-colors">
            <Twitter size={18} />
          </a>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/20">
           <div>&copy; 2026 Bihari Baithak Restaurant. All rights reserved.</div>
           <div className="flex gap-8">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gold transition-colors">Career</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
