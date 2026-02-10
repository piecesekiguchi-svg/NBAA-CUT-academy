import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  id: number;
  title: string;
  subtitle: string;
  description: string[];
  icon: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ id, title, subtitle, description, icon }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-neutral-900/50 border border-nba-gold/20 p-8 rounded-sm hover:border-nba-gold/50 transition-colors duration-300 flex flex-col h-full"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-nba-black rounded-full border border-nba-gold/30">
          {icon}
        </div>
        <div className="text-nba-gold/40 text-5xl font-serif absolute right-6 top-6 opacity-20">
            {id.toString().padStart(2, '0')}
        </div>
      </div>
      
      <h3 className="text-xl md:text-2xl font-serif text-nba-gold mb-2">
        {title}
      </h3>
      <h4 className="text-white font-medium mb-6 text-sm md:text-base border-b border-white/10 pb-4">
        {subtitle}
      </h4>
      
      <ul className="space-y-3 text-neutral-400 text-sm leading-relaxed list-none">
        {description.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-nba-gold mt-1.5 text-[0.6rem]">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default FeatureCard;