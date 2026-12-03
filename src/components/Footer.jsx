import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { github, linkedin, email } = portfolioData.personal;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-slate-950/90 backdrop-blur border-t border-slate-900/60 py-12 light:bg-slate-50 light:border-slate-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Branding */}
          <div className="text-center md:text-left">
            <span className="font-mono text-lg font-bold tracking-tight text-accentIndigo">
              &lt;
              <span className="text-white light:text-slate-900 transition-colors">Mubashir</span>
              <span className="text-accentTeal font-medium">.ai</span>
              &nbsp;/&gt;
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Building scalable full-stack web and Generative AI applications.
            </p>
          </div>

          {/* Socials (GitHub, LinkedIn, Email) */}
          <div className="flex items-center space-x-3.5">
            <motion.a
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-accentTeal/50 transition-colors duration-300 light:bg-white light:border-slate-200 light:text-slate-600 light:hover:text-slate-950"
              aria-label="GitHub"
            >
              <FaGithub size={16} />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-accentIndigo/50 transition-colors duration-300 light:bg-white light:border-slate-200 light:text-slate-600 light:hover:text-slate-950"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${email}`}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-accentCyan/50 transition-colors duration-300 light:bg-white light:border-slate-200 light:text-slate-600 light:hover:text-slate-950"
              aria-label="Email"
            >
              <Mail size={16} />
            </motion.a>
          </div>

          {/* Back to top */}
          <motion.button
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-accentTeal hover:border-accentTeal/50 transition-colors duration-300 cursor-pointer light:bg-white light:border-slate-200 light:text-slate-600 light:hover:text-accentTeal"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-slate-900/60 light:border-slate-200/60" />

        {/* Copy lines */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Sheik Mubashir Hussen. All rights reserved.</p>
          <div className="flex space-x-4">
            <span>Portfolio v2.0 // 3D Edition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
