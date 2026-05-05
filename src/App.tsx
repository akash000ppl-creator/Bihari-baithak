/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, PerspectiveCamera, PresentationControls, ScrollControls, Scroll, useScroll } from '@react-three/drei';
import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { Menu3D } from './components/sections/Menu3D';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { Reviews } from './components/sections/Reviews';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import { InteractiveScene } from './components/3d/InteractiveScene';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Artificial delay for cinematic feel
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleInitialInteraction = () => {
    if (window.speechSynthesis) {
      // Remove any existing speech
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("स्वागत है बिहारी बैठक में");
      utterance.lang = 'hi-IN';
      utterance.pitch = 1;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div 
      onMouseDown={handleInitialInteraction}
      onTouchStart={handleInitialInteraction}
      className="relative w-full min-h-screen bg-deep-black overflow-x-hidden font-sans"
    >
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-black"
          >
            <div className="text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gold text-4xl font-display italic mb-4"
              >
                Bihari Baithak
              </motion.h1>
              <div className="h-[1px] w-48 bg-gold-dark/30 mx-auto overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="h-full w-full bg-gold shadow-[0_0_15px_rgba(212,175,55,1)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main className="relative">
        {/* Full-screen 3D Background / Interactive Layer */}
        <div className="fixed inset-0 z-0 pointer-events-auto">
          <Canvas shadows dpr={[1, 2]}>
            <Suspense fallback={null}>
              <InteractiveScene />
              <Environment preset="city" />
            </Suspense>
          </Canvas>
        </div>

        {/* Scrollable Overlay Sections */}
        <div className="relative z-10 w-full overflow-hidden">
          <Hero />
          <About />
          <Menu3D />
          <Gallery />
          <Reviews />
          <Contact />
          <Footer />
        </div>
      </main>

      {/* Sticky Mobile Bar */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 lg:hidden pointer-events-none"
      >
        <div className="flex gap-2 max-w-md mx-auto pointer-events-auto">
          <button className="flex-1 glass-gold py-3 rounded-full text-gold font-semibold text-sm flex items-center justify-center gap-2">
            Order Now
          </button>
          <button className="flex-1 bg-gold text-black py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2">
            Reserve Table
          </button>
        </div>
      </motion.div>
    </div>
  );
}
