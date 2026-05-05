import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Clock, Award, Users } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="relative py-40 px-6 bg-deep-black/80">
      <div className="container max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 1 }}
           className="relative"
        >
          <div className="text-gold text-[10px] uppercase tracking-[0.4em] mb-6">The Legacy</div>
          <h2 className="text-5xl md:text-7xl mb-8 leading-tight italic">
            Authenticity meets <br />
            <span className="text-gold-light not-italic">Modernity</span>
          </h2>
          <p className="text-white/60 leading-loose font-light mb-10">
            Founded with a passion for preserving the rich culinary heritage of Bihar while embracing modern gastronomy, 
            Bihari Baithak offers a refined dining experience that transcends expectations. Our chefs curate 
            each plate with precision, using locally sourced ingredients and age-old techniques.
          </p>

          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col items-start gap-3">
               <div className="w-10 h-10 glass-gold rounded-xl flex items-center justify-center text-gold">
                  <Flame size={20} />
               </div>
               <div className="font-display text-2xl">4.7★</div>
               <div className="text-[10px] text-white/40 uppercase tracking-widest">Customer Rating</div>
            </div>
            <div className="flex flex-col items-start gap-3">
               <div className="w-10 h-10 glass-gold rounded-xl flex items-center justify-center text-gold">
                  <Clock size={20} />
               </div>
               <div className="font-display text-2xl">11 AM - 11 PM</div>
               <div className="text-[10px] text-white/40 uppercase tracking-widest">Daily Service</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2 }}
           className="relative aspect-square"
        >
          <div className="absolute inset-0 glass border-white/5 rotate-3 -z-10 rounded-3xl" />
          <div className="absolute inset-0 glass border-white/10 -rotate-3 -z-10 rounded-3xl" />
          <img 
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=1000" 
            alt="The Chef at work"
            className="w-full h-full object-cover rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -right-10 glass-gold p-8 rounded-2xl hidden md:block">
             <div className="flex items-center gap-4">
                <div className="bg-gold text-black p-3 rounded-full">
                   <Award size={24} />
                </div>
                <div>
                   <div className="font-display text-xl">Best of Patna</div>
                   <div className="text-[9px] uppercase tracking-widest text-gold-light mt-1">2023 - 2025</div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
