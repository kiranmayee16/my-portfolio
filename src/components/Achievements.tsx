import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Trophy, Medal, Star } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    title: 'Academic Excellence Award',
    desc: 'Awarded for exceptional performance in B.Tech (CSE) across I, II, & III years.',
    icon: <Trophy className="w-8 h-8 text-yellow-400" />,
  },
  {
    title: 'Republic Day Camp',
    desc: 'Selected to represent in the prestigious Republic Day Camp in NCC (2017).',
    icon: <Star className="w-8 h-8 text-blue-400" />,
  },
  {
    title: 'State Level Silver Medal',
    desc: 'Secured Silver Medal at the State Level in NCC as Best Cadet.',
    icon: <Medal className="w-8 h-8 text-slate-300" />,
  },
  {
    title: 'Yoga Competition',
    desc: 'Won 2nd Prize showcasing discipline and physical wellness.',
    icon: <Medal className="w-8 h-8 text-emerald-400" />,
  },
  {
    title: 'E-Collage Making',
    desc: 'Secured 3rd Prize demonstrating creativity and digital art skills.',
    icon: <Star className="w-8 h-8 text-purple-400" />,
  },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          title="Honors & Achievements"
          subtitle="Milestones of dedication and excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-[#10B981]/50 transition-colors"
            >
              {/* Shine effect on hover */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-[#10B981]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-full bg-[#10B981]/10 ring-1 ring-[#10B981]/30 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-display emerald-gradient-text">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};