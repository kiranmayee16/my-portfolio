import React from 'react';
import { motion } from 'framer-motion';

const LANGUAGES = [
  { name: 'English', level: 'Full Professional Proficiency', percent: 95 },
  { name: 'Hindi', level: 'Full Professional Proficiency', percent: 90 },
  { name: 'Telugu', level: 'Native or Bilingual Proficiency', percent: 100 },
];

export const Languages = () => {
  return (
    <div className="mb-24">
      <h3 className="text-2xl font-bold font-display text-white mb-8 text-center">
        Languages
      </h3>

      <div className="flex flex-col gap-6 max-w-3xl mx-auto">
        {LANGUAGES.map((lang, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="glass-card p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="w-1/3">
              <h4 className="text-lg font-bold text-white">{lang.name}</h4>
              <p className="text-sm text-muted-foreground">{lang.level}</p>
            </div>

            <div className="w-full md:w-2/3 h-2 bg-black/40 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.percent}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.2 + index * 0.1,
                  ease: 'easeOut',
                }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};