import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const profilePhoto = '/profile.png.png';

const TYPING_WORDS = [
  'Computer Science Graduate', 'Python Developer',
  'Machine Learning Enthusiast', 'AI Explorer',
  'Web Developer', 'Technology Enthusiast',
];

export const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPING_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && text === currentWord) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }
    if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
      return;
    }
    const timeout = setTimeout(() => {
      setText((prev) => isDeleting ? currentWord.substring(0, prev.length - 1) : currentWord.substring(0, prev.length + 1));
    }, typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <section id="home" className="min-h-[100dvh] flex items-center justify-center pt-20 relative px-6">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
          className="order-2 lg:order-1 space-y-6 text-center lg:text-left">
          <div className="inline-block px-4 py-1.5 rounded-full glass-card border border-primary/30 text-primary font-medium text-sm mb-4">
            Hello World
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-display leading-tight">
            Hi, I'm <br />
            <span className="text-white">T. J. Prakruthi</span> <span className="inline-block">👋</span>
          </h1>
          <div className="h-12 md:h-16 flex items-center justify-center lg:justify-start">
            <h2 className="text-2xl md:text-3xl font-semibold text-secondary">
              {text}<span className="animate-pulse ml-1">|</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Passionate about transforming ideas into intelligent solutions through programming, machine learning,
            and innovative software development while continuously exploring new technologies.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-6">
            <a href="/resume.pdf" download="T.J.Prakruthi_Resume.pdf"
              className="relative px-8 py-3.5 bg-primary text-white font-semibold rounded-full overflow-hidden group hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)] transition-all">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative z-10">Download Resume</span>
            </a>
            <a href="#projects" className="px-8 py-3.5 glass-card text-white font-semibold rounded-full hover:bg-white/10 transition-colors border border-white/20">
              Explore Projects
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring' }} className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
          <div className="absolute inset-0 w-72 h-72 md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] mx-auto rounded-full border border-primary/20 neon-ring opacity-50 blur-[2px]"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-1.5 neon-ring z-10 animate-float">
            <div className="w-full h-full rounded-full bg-[#0F172A] p-2 overflow-hidden relative">
              <img src={profilePhoto} alt="T. J. Prakruthi" className="w-full h-full object-cover rounded-full" />
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]"></div>
            </div>
          </div>
          <motion.div animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute top-10 left-10 lg:-left-4 glass-card px-4 py-2 rounded-full font-mono text-sm text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] z-20">
            Python
          </motion.div>
          <motion.div animate={{ y: [10, -10, 10] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute bottom-20 right-4 lg:-right-8 glass-card px-4 py-2 rounded-full font-mono text-sm text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.3)] z-20">
            Machine Learning
          </motion.div>
        </motion.div>
      </div>
      <motion.a href="#about" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-8 h-12 rounded-full border-2 border-white/30 flex justify-center pt-2 hover:border-primary/50 transition-colors">
        <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce"></div>
      </motion.a>
    </section>
  );
};