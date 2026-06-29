import React from 'react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="relative mt-20">

      {/* Wave SVG divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none -translate-y-full">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-[#0F172A]"
          />
        </svg>
      </div>

      <div className="bg-[#0F172A] border-t border-white/5 pt-12 pb-8 px-6 relative z-10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold font-display text-white tracking-tighter mb-2">
              TJP<span className="text-primary">.</span>
            </h2>
            <p className="text-muted-foreground text-sm">
              Building Intelligent Solutions Through Data and Innovation.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/t-j-prakruthi-a16b21254"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-white hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all"
            >
              <FaLinkedinIn className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/TJ12-Prakruthi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-white hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all"
            >
              <FaGithub className="w-6 h-6" />
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} T. J. Prakruthi. All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
};