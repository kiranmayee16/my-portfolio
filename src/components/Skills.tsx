import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './ui/TiltCard';
import { SiPython, SiDjango, SiMysql, SiCplusplus, SiC, SiScikitlearn } from 'react-icons/si';
import { FaJava, FaBrain } from 'react-icons/fa';

const SKILLS = [
  { name: 'Python', icon: <SiPython className="text-[#3776AB]" />, color: 'rgba(55,118,171,0.2)' },
  { name: 'Machine Learning', icon: <SiScikitlearn className="text-[#F7931E]" />, color: 'rgba(247,147,30,0.2)' },
  { name: 'Deep Learning', icon: <FaBrain className="text-[#8B5CF6]" />, color: 'rgba(139,92,246,0.2)' },
  { name: 'Django', icon: <SiDjango className="text-[#092E20]" />, color: 'rgba(9,46,32,0.4)' },
  { name: 'C++', icon: <SiCplusplus className="text-[#00599C]" />, color: 'rgba(0,89,156,0.2)' },
  { name: 'C', icon: <SiC className="text-[#A8B9CC]" />, color: 'rgba(168,185,204,0.2)' },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" />, color: 'rgba(68,121,161,0.2)' },
  { name: 'Java', icon: <FaJava className="text-[#ED8B00]" />, color: 'rgba(237,139,0,0.2)' },
];

export const Skills = () => (
  <section id="skills" className="py-24 px-6 relative">
    <div className="container mx-auto max-w-5xl">
      <SectionHeading title="Technical Arsenal" subtitle="Tools and technologies I use to bring ideas to life." />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-8">
        {SKILLS.map((skill, index) => (
          <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }} transition={{ delay: index * 0.1, duration: 0.5 }}>
            <TiltCard className="h-full">
              <div className="glass-card h-full p-6 flex flex-col items-center justify-center gap-4 rounded-xl cursor-pointer hover:shadow-lg border border-white/5 relative overflow-hidden group"
                style={{ '--hover-bg': skill.color } as React.CSSProperties}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[var(--hover-bg)] pointer-events-none"></div>
                <div className="text-4xl md:text-5xl drop-shadow-lg relative z-10 transform group-hover:scale-110 transition-transform duration-300">{skill.icon}</div>
                <h4 className="text-white font-medium text-center relative z-10">{skill.name}</h4>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);