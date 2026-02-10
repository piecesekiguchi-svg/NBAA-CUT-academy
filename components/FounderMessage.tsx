import React from 'react';
import { motion } from 'framer-motion';
import { MESSAGE_TEXT } from '../constants';

const FounderMessage: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-neutral-900 text-white relative">
      <div className="max-w-2xl mx-auto text-center space-y-8 font-serif leading-loose">
        {MESSAGE_TEXT.map((line, index) => {
            // Add extra spacing for dramatic effect at certain points
            const isBreak = line === "でも今は" || line === "ただ" || line === "郊外でも";
            const isHighlight = line === "郊外か 都会かじゃない" || line === "本気か そうじゃないか";

            return (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className={`${isBreak ? 'mt-12 md:mt-16' : ''} ${isHighlight ? 'text-nba-gold text-xl md:text-2xl font-bold mt-8' : 'text-neutral-300 md:text-lg'}`}
                >
                    {line}
                </motion.div>
            )
        })}
      </div>
    </section>
  );
};

export default FounderMessage;