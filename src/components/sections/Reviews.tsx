import React from 'react';
import { motion } from 'framer-motion';
import { Star, StarOff, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: "Akash Sharma",
    rating: 5,
    text: "Must try Chicken 65 & Drums of Heaven. The ambiance is truly premium, never seen something like this in Patna.",
    date: "2 days ago"
  },
  {
    name: "Priyanka Singh",
    rating: 5,
    text: "Fantastic North Indian Thali. The service was impeccable. Highly recommended for family dinners.",
    date: "1 week ago"
  },
  {
    name: "Rohit Varma",
    rating: 4,
    text: "Authentic flavors. The biryani is a standout. RC Western Mall has finally got a world-class restaurant.",
    date: "3 weeks ago"
  }
];

export function Reviews() {
  return (
    <section className="relative py-32 px-6 bg-white/[0.02]">
       <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-20">
             <div className="flex items-center justify-center gap-2 text-gold mb-4">
                <Star size={24} fill="currentColor" />
                <span className="text-4xl font-display font-bold">4.7</span>
                <span className="text-white/40">/ 5.0</span>
             </div>
             <h2 className="text-4xl md:text-5xl italic">Bespoke Experiences</h2>
             <p className="text-white/30 uppercase tracking-widest text-[9px] mt-2">What our patrons say</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {REVIEWS.map((review, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className="glass p-10 rounded-3xl relative group hover:glass-gold transition-all duration-500"
               >
                 <Quote className="absolute top-8 right-8 text-white/5 opacity-20 group-hover:text-gold transition-colors" size={48} />
                 <div className="flex gap-1 mb-6 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                 </div>
                 <p className="text-white/60 font-light italic leading-relaxed mb-8">"{review.text}"</p>
                 <div className="flex flex-col">
                    <span className="text-white/90 font-semibold">{review.name}</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/30 mt-1">{review.date}</span>
                 </div>
               </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
}
