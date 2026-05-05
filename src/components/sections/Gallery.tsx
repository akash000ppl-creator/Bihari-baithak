import React from 'react';
import { motion } from 'framer-motion';

const IMAGES = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600'
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20 px-4">
           <div>
              <h2 className="text-4xl md:text-6xl mb-4 italic">Captured Moments</h2>
              <p className="text-white/40 uppercase tracking-[0.3em] text-[10px]">A glimpse into our world</p>
           </div>
           <p className="max-w-md text-white/50 font-light text-right text-sm">
             Every corner of Bihari Baithak is designed to evoke elegance, mirroring the craftsmanship in our cuisine.
           </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-12 snap-x no-scrollbar">
           {IMAGES.map((src, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: index * 0.1 }}
               className="min-w-[300px] md:min-w-[450px] aspect-[4/5] relative group cursor-pointer snap-center"
             >
                <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay pointer-events-none" />
                <img 
                  src={src} 
                  alt={`Gallery ${index}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 rounded-2xl"
                  referrerPolicy="no-referrer"
                />
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
