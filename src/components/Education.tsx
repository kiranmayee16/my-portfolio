import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { GraduationCap, MapPin, Award } from 'lucide-react';

const EDUCATION_DATA = [
  { degree: 'B.Tech (CSE)', institution: 'Amity University', score: 'CGPA: 9.31', period: '2020 – 2024', location: 'Gwalior, Madhya Pradesh' },
  { degree: 'Class XII', institution: 'MPRM Sri Viswasanthi Jr. College', score: 'CGPA: 9.71', period: '2018 – 2020', location: 'Vijayawada, Andhra Pradesh' },
  { degree: 'Class X', institution: 'DVDBS Chinmaya Vidyalaya', score: 'CGPA: 10', period: '2017 – 2018', location: 'Anantapur, Andhra Pradesh' },
];

export const Education = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start center', 'end center'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading title="Education" />
        <div ref={containerRef} className="relative mt-16">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2"></div>
          <motion.div className="absolute left-8 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary -translate-x-1/2 origin-top" style={{ height: lineHeight }}></motion.div>
          <div className="space-y-16">
            {EDUCATION_DATA.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex items-center justify-between md:justify-normal w-full group">
                  <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-100px' }}
                    className="absolute left-8 md:left-1/2 w-5 h-5 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 group-hover:border-secondary transition-colors group-hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"></motion.div>
                  <div className={`hidden md:block w-5/12 ${isEven ? 'pr-12 text-right' : 'pl-12 ml-auto'}`}>
                    <motion.div initial={{ opacity: 0, x: isEven ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }} className="glass-card p-6 rounded-xl">
                      <h4 className="text-2xl font-bold text-white mb-2">{item.degree}</h4>
                      <h5 className="text-primary font-medium text-lg mb-4">{item.institution}</h5>
                      <div className={`flex flex-col gap-2 text-sm text-muted-foreground ${isEven ? 'items-end' : 'items-start'}`}>
                        <div className="flex items-center gap-2"><Award className="w-4 h-4 text-emerald-400" /> {item.score}</div>
                        <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-secondary" /> {item.period}</div>
                        <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {item.location}</div>
                      </div>
                    </motion.div>
                  </div>
                  <div className="md:hidden w-full pl-20">
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }}
                      className="glass-card p-6 rounded-xl border border-white/5">
                      <h4 className="text-xl font-bold text-white mb-1">{item.degree}</h4>
                      <h5 className="text-primary font-medium mb-4">{item.institution}</h5>
                      <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2"><Award className="w-4 h-4 text-emerald-400" /> {item.score}</div>
                        <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-secondary" /> {item.period}</div>
                        <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {item.location}</div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};