import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronRight, Utensils } from 'lucide-react';
import { cn } from '../../lib/utils';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Shahi Lucknowi Biryani',
    price: '₹545',
    description: 'Slow-cooked aromatic basmati rice with tender goat meat, infused with saffron and hand-picked spices.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800',
    tags: ['Signature', 'Bestseller']
  },
  {
    id: 2,
    name: 'Drums of Heaven',
    price: '₹395',
    description: 'Succulent chicken wings tossed in a secret spicy schezwan glaze with toasted sesame.',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=800',
    tags: ['Must Try']
  },
  {
    id: 3,
    name: 'Maharaja Paneer Tikka',
    price: '₹425',
    description: 'Clay-oven roasted malai paneer with bell peppers, marinated in yellow chili yogurt.',
    image: 'https://images.unsplash.com/photo-1567184109411-47a7a3948530?auto=format&fit=crop&q=80&w=800',
    tags: ['Vegetarian']
  }
];

export function Menu3D() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section id="menu" className="relative py-32 px-6 min-h-screen flex flex-col items-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-gold/50 to-transparent" />
      
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl mb-4 italic">Culinary Curations</h2>
        <p className="text-white/40 uppercase tracking-[0.3em] text-[10px]">Exceptional taste, elegantly plates</p>
      </div>

      <div className="container max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Interactive Image Display */}
        <div className="relative aspect-square max-w-lg mx-auto w-full group">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeItem}
               initial={{ opacity: 0, scale: 0.9, rotateY: 45 }}
               animate={{ opacity: 1, scale: 1, rotateY: 0 }}
               exit={{ opacity: 0, scale: 1.1, rotateY: -45 }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
               className="w-full h-full glass-gold rounded-3xl p-4 overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <img 
                  src={MENU_ITEMS[activeItem].image} 
                  alt={MENU_ITEMS[activeItem].name}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute bottom-8 left-8 z-20">
                   <div className="flex gap-2 mb-3">
                     {MENU_ITEMS[activeItem].tags.map(tag => (
                       <span key={tag} className="bg-gold text-black text-[8px] uppercase tracking-tighter font-bold px-2 py-1 rounded">
                         {tag}
                       </span>
                     ))}
                   </div>
                   <div className="flex items-center gap-1 text-gold">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                   </div>
                </div>
             </motion.div>
           </AnimatePresence>

           {/* Floating Smoke/Effect */}
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 blur-[60px] rounded-full animate-pulse" />
        </div>

        {/* Menu Navigation */}
        <div className="flex flex-col gap-6">
           {MENU_ITEMS.map((item, index) => (
             <button
               key={item.id}
               onClick={() => setActiveItem(index)}
               className={cn(
                 "group relative flex items-start gap-6 p-8 transition-all duration-500 rounded-2xl text-left border overflow-hidden",
                 activeItem === index 
                   ? "glass-gold border-gold/40 scale-105" 
                   : "glass border-transparent hover:border-white/10 opacity-50 hover:opacity-100"
               )}
             >
               <div className={cn(
                 "w-12 h-12 rounded-full flex items-center justify-center transition-colors shrink-0",
                 activeItem === index ? "bg-gold text-black" : "bg-white/5 text-white/40"
               )}>
                 <Utensils size={20} />
               </div>
               
               <div className="flex-1">
                 <div className="flex justify-between items-center mb-2">
                   <h3 className="text-xl md:text-2xl">{item.name}</h3>
                   <span className="text-gold font-display text-xl">{item.price}</span>
                 </div>
                 <p className="text-white/50 text-sm font-light leading-relaxed mb-4">
                   {item.description}
                 </p>
                 <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    Add to order <ChevronRight size={14} />
                 </div>
               </div>
             </button>
           ))}
        </div>
      </div>
    </section>
  );
}
