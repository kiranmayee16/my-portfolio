import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Briefcase, Calendar } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Data Science Intern',
    company: 'Oasis InfoByte',
    period: '07/2023 – 08/2023',
    type: 'Remote',
    projects: [
      'Sales Prediction with Python',
      'Car Price Prediction with Machine Learning',
      'Unemployment Analysis with Python',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'LetsGrowMore',
    period: '05/2023 – 06/2023',
    type: 'Remote',
    projects: [
      'Handwritten Equation Solver using CNN',
      'Exploratory Data Analysis on Terrorism Dataset',
      'Image to Pencil Sketch Conversion using Python',
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading title="Experience" />

        <div className="space-y-8 mt-12">
          {EXPERIENCES.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 hover:border-primary/30 transition-all relative overflow-hidden group"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">

                  {/* Left: role, company, bullet points */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/20 rounded-lg text-primary">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <h3 className="text-2xl font-bold text-white font-display">
                        {exp.role}
                      </h3>
                    </div>

                    <h4 className="text-xl text-secondary font-medium ml-11 mb-4">
                      {exp.company}
                    </h4>

                    <ul className="space-y-2 ml-11">
                      {exp.projects.map((project, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: period & type badge */}
                  <div className="flex flex-col gap-2 bg-black/20 p-4 rounded-xl border border-white/5 md:min-w-[200px] h-fit">
                    <div className="flex items-center gap-2 text-slate-300 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 text-sm">
                      <span className="w-4 text-center text-primary">·</span>
                      {exp.type}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};