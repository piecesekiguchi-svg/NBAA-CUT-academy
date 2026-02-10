import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-nba-black text-center px-4 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-nba-black to-black opacity-80 z-0"></div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-10 z-0 mix-blend-overlay"></div>

      <div className="z-10 flex flex-col items-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-9xl font-serif text-nba-gold font-bold tracking-tighter drop-shadow-xl">
            NBA<br />
            <span className="text-4xl md:text-7xl font-light italic">online</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="space-y-4"
        >
          <p className="text-nba-goldLight text-lg md:text-2xl font-serif tracking-widest border-t border-b border-nba-gold/30 py-4 px-8">
            美容師が “確実に上手くなる”<br className="md:hidden" /> ためのオンラインサロン
          </p>
          <p className="text-neutral-500 text-sm uppercase tracking-[0.3em] mt-8">
            NBA Online Advance
          </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 animate-bounce"
        >
            <span className="text-nba-gold text-2xl">↓</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;