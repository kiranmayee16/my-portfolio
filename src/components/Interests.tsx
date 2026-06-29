import React from 'react';
import { motion } from 'framer-motion';

const INTERESTS = ['Singing', 'Dancing', 'Yoga', 'Bhagavad Gita', 'Drawing'];

export const Interests = () => {
  return (
    <div className="py-12" id="interests">
      <h3 className="text-2xl font-bold font-display text-white mb-8 text-center">
        Interests & Hobbies
      </h3>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {INTERESTS.map((interest, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{
                repeat: Infinity,
                duration: 3 + index * 0.5,
                delay: index * 0.3,
                ease: 'easeInOut',
              }}
              className="px-6 py-3 glass-card rounded-full text-white font-medium hover:border-primary/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all cursor-default"
            >
              {interest}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};