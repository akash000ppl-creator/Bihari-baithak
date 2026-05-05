import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Send, MapPin, Search, Compass, Utensils } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="container max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-gold p-10 md:p-14 rounded-[2rem]"
          >
            <h2 className="text-4xl mb-8">Secure your table</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-gold outline-none transition-colors text-sm" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Phone Number</label>
                    <input type="tel" placeholder="+91 XXX XXX XXXX" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-gold outline-none transition-colors text-sm" />
                 </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Date</label>
                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-gold outline-none transition-colors text-sm text-white/50" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Time</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-gold outline-none transition-colors text-sm text-white/50">
                       <option>7:00 PM</option>
                       <option>8:00 PM</option>
                       <option>9:00 PM</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Guests</label>
                    <input type="number" min="1" max="20" placeholder="2" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-gold outline-none transition-colors text-sm" />
                 </div>
              </div>
              <button className="w-full bg-gold text-black font-bold py-5 rounded-xl uppercase tracking-[0.2em] text-xs hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-3">
                Confirm Reservation <Send size={16} />
              </button>
            </form>
          </motion.div>

          {/* Location Experience */}
          <div className="space-y-12">
            <div>
               <h2 className="text-4xl mb-6 italic">Visit Us</h2>
               <div className="space-y-4">
                 <div className="flex items-center gap-4 text-white/70">
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                       <MapPin size={18} />
                    </div>
                    <p className="text-sm">3rd Floor, RC Western Mall, Bailey Rd, RPS More, Patna</p>
                 </div>
                 <div className="flex items-center gap-4 text-white/70">
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                       <Compass size={18} />
                    </div>
                    <p className="text-sm">Landmark: Opposite RPS More Metro Pillar 64</p>
                 </div>
               </div>
            </div>

            {/* Simulated 3D Map View */}
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="relative h-80 glass rounded-[2rem] overflow-hidden group cursor-crosshair"
            >
               <div className="absolute inset-0 bg-gold/5 z-10 mix-blend-overlay pointer-events-none" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gold/20 animate-ping absolute rounded-full -inset-4" />
                    <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.8)] relative z-20">
                       <Utensils size={16} color="black" fill="black" />
                    </div>
                  </div>
               </div>
               
               {/* Decorative Grid for Map Look */}
               <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
               
               <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest text-white/40">Virtual Map | Patna</span>
                  <button className="glass px-4 py-2 rounded-lg text-[9px] uppercase tracking-widest flex items-center gap-2">
                    Open in Maps <Search size={10} />
                  </button>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
