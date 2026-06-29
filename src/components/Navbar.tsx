import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Interests', href: '#interests' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.name.toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 200) current = link.name.toLowerCase();
      }
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0F172A]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold font-display text-white tracking-tighter">
          TJP<span className="text-primary">.</span>
        </a>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === link.name.toLowerCase() ? 'text-primary' : 'text-slate-300'}`}>
              {link.name}
            </a>
          ))}
        </nav>
        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-[#0F172A]/95 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium transition-colors ${activeSection === link.name.toLowerCase() ? 'text-primary' : 'text-slate-300'}`}>
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
};