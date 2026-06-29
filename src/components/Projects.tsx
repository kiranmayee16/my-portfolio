import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './ui/TiltCard';
import { CalendarDays, Code2 } from 'lucide-react';

const PROJECTS = [
  { title: 'Kernel Amity – Blogging Website', period: '05/2024 – 06/2024', tech: ['HTML', 'CSS', 'Bootstrap', 'Django', 'SQLite'], desc: 'A fully functional blogging platform built with a robust Django backend. Features user authentication, dynamic post creation, and responsive design.', color: 'from-purple-500 to-indigo-500' },
  { title: 'Email Spam Detection', period: '07/2023 – 08/2023', tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn'], desc: 'A machine learning model to classify emails as spam or ham using Natural Language Processing and supervised learning algorithms.', color: 'from-cyan-400 to-blue-500' },
  { title: 'Next Word Prediction', period: '05/2023 – 06/2023', tech: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Matplotlib'], desc: 'A deep learning LSTM model trained on text corpus to accurately predict the next word in a sequence.', color: 'from-emerald-400 to-teal-500' },
];

export const Projects = () => (
  <section id="projects" className="py-24 px-6 relative">
    <div className="container mx-auto max-w-6xl">
      <SectionHeading title="Featured Projects" subtitle="Showcasing my journey from concept to code." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {PROJECTS.map((project, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }} transition={{ delay: index * 0.2 }}>
            <TiltCard className="h-full">
              <div className="gradient-border-card h-full p-6 flex flex-col relative overflow-hidden group">
                <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${project.color} rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-white mb-3 font-display leading-tight">{project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-secondary mb-4 font-mono">
                    <CalendarDays className="w-4 h-4" />{project.period}
                  </div>
                  <p className="text-muted-foreground mb-6 flex-grow">{project.desc}</p>
                  <div className="space-y-3 mt-auto">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
                      <Code2 className="w-4 h-4" /> Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-slate-300">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);