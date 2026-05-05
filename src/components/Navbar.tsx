import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Instagram, Facebook, Phone, Music2, Volume2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isMusic, setIsMusic] = React.useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
    >
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 glass-gold rounded-full flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
          <UtensilsCrossed size={18} />
        </div>
        <span className="font-display text-xl text-white tracking-widest uppercase">
          Bihari <span className="text-gold">Baithak</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-semibold text-white/70">
        <a href="#about" className="hover:text-gold transition-colors">The Story</a>
        <a href="#menu" className="hover:text-gold transition-colors">Menu</a>
        <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
        <a href="#contact" className="hover:text-gold transition-colors">Location</a>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsMusic(!isMusic)}
          className={cn(
            "w-10 h-10 glass rounded-full flex items-center justify-center transition-colors shrink-0",
            isMusic ? "text-gold" : "text-white/20"
          )}
        >
          {isMusic ? <Volume2 size={16} /> : <Music2 size={16} />}
        </button>
        <button className="hidden lg:block border border-gold/30 px-6 py-2 rounded-full text-[10px] uppercase tracking-widest text-gold hover:bg-gold/10 transition-all">
          Reserve Table
        </button>
        <div className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 cursor-pointer hover:text-white transition-colors">
          <Phone size={16} />
        </div>
      </div>
    </motion.nav>
  );
}
