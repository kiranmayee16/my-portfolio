import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's connect and build something amazing together."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-center">

          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-display font-bold text-white mb-6">
              Connect With Me
            </h3>

            {/* Email */}
            <a href="mailto:kruthithambi3@gmail.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-white font-medium group-hover:text-primary transition-colors">
                  kruthithambi3@gmail.com
                </p>
              </div>
            </a>

            {/* Phone */}
            <a href="tel:+919121986376" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-white font-medium group-hover:text-secondary transition-colors">
                  +91 9121986376
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-white font-medium">
                  Hindupur, Anantapur, Andhra Pradesh
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-6 flex gap-4">
              <a
                href="https://linkedin.com/in/t-j-prakruthi-a16b21254"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#0A66C2] hover:-translate-y-2 hover:shadow-[0_0_15px_rgba(10,102,194,0.5)] transition-all bg-white/5"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/TJ12-Prakruthi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white hover:-translate-y-2 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all bg-white/5"
              >
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right — Message Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 blur-[50px] pointer-events-none" />

            <h3 className="text-2xl font-display font-bold text-white mb-6 relative z-10">
              Send a Message
            </h3>

            <form
              className="space-y-4 relative z-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-shadow"
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};