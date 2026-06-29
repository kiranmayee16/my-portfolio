import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './ui/TiltCard';
import { FaCertificate } from 'react-icons/fa';

const CERTIFICATES = [
  { name: 'C++', issuer: 'Udemy' },
  { name: 'Data Structures', issuer: 'Udemy' },
  { name: 'Machine Learning', issuer: 'Coincent' },
  { name: 'Machine Learning', issuer: 'Internshala Trainings' },
  { name: 'Google Data Analytics', issuer: 'Coursera' },
];

export const Certificates = () => {
  return (
    <section id="certificates" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading
          title="Certifications"
          subtitle="Continuous learning to master modern technologies."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {CERTIFICATES.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard>
                <div className="glass-card p-6 rounded-xl flex items-center gap-5 border border-white/10 hover:border-secondary/50 transition-colors group">
                  <div className="p-3 bg-secondary/10 text-secondary rounded-lg group-hover:bg-secondary/20 transition-colors">
                    <FaCertificate className="w-6 h-6 animate-float-slow" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white font-display leading-tight mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-secondary font-mono">{cert.issuer}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};