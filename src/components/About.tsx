import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Terminal, BrainCircuit, Code, BookOpen } from 'lucide-react';

export const About = () => {
  const highlights = [
    { icon: <Terminal className="w-6 h-6 text-primary" />, title: 'Software Development', desc: 'Building robust, scalable applications using modern stacks.' },
    { icon: <BrainCircuit className="w-6 h-6 text-secondary" />, title: 'AI & Machine Learning', desc: 'Implementing intelligent models for real-world data problems.' },
    { icon: <Code className="w-6 h-6 text-emerald-400" />, title: 'Continuous Learner', desc: 'Constantly exploring new frameworks and algorithms.' },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading title="About Me" subtitle="A glimpse into my journey and what drives my passion for technology." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }} className="glass-card rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 blur-[60px] rounded-full"></div>
            <h3 className="text-2xl font-display font-semibold mb-6 text-white flex items-center gap-3">
              <BookOpen className="text-secondary" /> The Journey
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>I am a recent Computer Science graduate (B.Tech CSE from Amity University) with a stellar CGPA of 9.31. My academic journey has been fueled by a deep-seated curiosity about how systems work and how data can be leveraged to create intelligent solutions.</p>
              <p>My expertise lies at the intersection of traditional software development and modern artificial intelligence. Whether it's crafting efficient algorithms in C++ & Python, building robust backends with Django, or training machine learning models, I thrive on solving complex problems.</p>
              <p>Beyond coding, I am a continuous learner, always eager to experiment with new technologies and methodologies to stay at the forefront of the ever-evolving tech landscape.</p>
            </div>
          </motion.div>
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }} transition={{ delay: index * 0.2 }}
                className="glass-card p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors group">
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-lg bg-white/5 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 font-display">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};