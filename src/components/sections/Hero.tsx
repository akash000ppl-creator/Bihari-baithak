import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-transparent to-deep-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920" 
          alt="Restaurant Ambiance" 
          className="w-full h-full object-cover opacity-40 scale-110 animate-[pulse_10s_ease-in-out_infinite]"
          referrerPolicy="no-referrer"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-20 text-center max-w-4xl"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="inline-block text-[10px] uppercase tracking-[0.5em] text-gold mb-6 border-b border-gold/20 pb-2"
        >
          Fine Dine Experience in Patna
        </motion.span>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-none">
          Bihari <br className="md:hidden" />
          <span className="italic font-normal text-gold-light">Baithak</span>
        </h1>
        
        <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed font-light">
          A luxury culinary voyage celebrating the authentic flavors of multi-cuisine delights 
          on the 3rd floor of RC Western Mall, Patna.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gold text-black px-10 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Reserve Table
          </motion.button>
          
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            className="glass px-8 py-4 rounded-full text-xs uppercase tracking-widest text-white border-white/20"
          >
            Explore Menu
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Meta Grid */}
      <div className="absolute bottom-12 left-12 hidden lg:flex flex-col gap-6">
        <div className="flex items-center gap-4 text-white/40 hover:text-gold transition-colors cursor-pointer group">
          <div className="w-10 h-10 glass-gold rounded-full flex items-center justify-center p-2 group-hover:bg-gold/20">
            <MapPin size={16} />
          </div>
          <div className="text-[9px] uppercase tracking-widest">
            RC Western Mall <br /> Bailey Road, Patna
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex items-center gap-4">
         <div className="flex flex-col items-end gap-1">
           <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Contact Us</span>
           <span className="text-sm font-semibold">+91 98765 43210</span>
         </div>
         <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-green-500 cursor-pointer">
           <MessageCircle size={24} />
         </div>
      </div>

      {/* Decorative Line */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-[1px] bg-white/10 hidden xl:block" />
    </section>
  );
}
