import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, FileText, ArrowRight, Code, Sparkles, Layers, Cpu, Check, Zap } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import { downloadResumeAsPdf } from '../utils/resumePdf';
import { Tilt3DCard } from './Tilt3DCard';

const rotatingRoles = [
  'Full Stack Software Engineer',
  'Generative AI & LLM Developer',
  'Python & FastAPI Architect',
  'React & Cloud Systems Builder',
];

export default function Hero() {
  const { name, pitch, github, linkedin, email, phone, cvLink, cvPdfName, location } =
    portfolioData.personal;

  const [roleIdx, setRoleIdx] = useState(0);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % rotatingRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadPdf = async (e) => {
    e.preventDefault();
    if (downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      await downloadResumeAsPdf(
        cvLink,
        cvPdfName || 'Sheik_Mubashir_Hussen_Resume.pdf',
        portfolioData
      );
      setPdfSuccess(true);
      setTimeout(() => setPdfSuccess(false), 3000);
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-14 overflow-hidden tech-grid transition-colors duration-300"
    >
      {/* Background volumetric glow meshes */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.9, 0.65] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[12%] left-[4%] w-[36rem] h-[36rem] rounded-full glow-blur-indigo pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.08, 0.95, 1.08], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[4%] right-[4%] w-[32rem] h-[32rem] rounded-full glow-blur-teal pointer-events-none"
      />
      <motion.div
        animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[45%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] rounded-full glow-blur-cyan pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Info Column with Kinetic Entrance & soft readability scrim over moving background */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center text-left p-5 sm:p-7 rounded-3xl bg-slate-950/55 backdrop-blur-[2px] border border-slate-900/50 light:bg-white/65 light:border-slate-200/60"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tag Badge */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.04, y: -2 }}
              className="inline-flex items-center space-x-2 bg-slate-900/90 border border-slate-800/80 px-3.5 py-1.5 rounded-full w-fit mb-6 shadow-lg shadow-accentTeal/10 light:bg-white light:border-slate-200"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accentTeal opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accentTeal"></span>
              </span>
              <span className="font-mono text-[10px] text-accentTeal tracking-wider uppercase font-semibold">
                Available for Opportunities
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h2 className="font-sans text-base sm:text-lg font-medium text-slate-400 light:text-slate-600 tracking-wide">
                Hi, I'm
              </h2>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white light:text-slate-950 leading-none">
                {name}
              </h1>

              {/* Role Carousel (crisp 2D settle for sharp typography) */}
              <div className="h-9 sm:h-10 mt-3 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={rotatingRoles[roleIdx]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accentIndigo via-accentCyan to-accentTeal animate-gradient-x"
                  >
                    {rotatingRoles[roleIdx]}
                  </motion.h3>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Pitch Text */}
            <motion.p
              variants={itemVariants}
              className="mt-5 font-sans text-base sm:text-lg text-slate-400 light:text-slate-600 leading-relaxed max-w-2xl"
            >
              {pitch}
            </motion.p>

            {/* Actions */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4 items-center">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-accentIndigo via-indigo-500 to-cyan-600 animate-gradient-x hover:shadow-xl hover:shadow-indigo-500/35 transition-all duration-300 cursor-pointer"
              >
                View Projects
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-800 hover:border-accentTeal/60 bg-slate-900/70 backdrop-blur rounded-lg text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-900 hover:shadow-lg hover:shadow-accentTeal/15 transition-all duration-300 cursor-pointer light:bg-white light:border-slate-200 light:text-slate-700 light:hover:bg-slate-50 light:hover:text-slate-950"
              >
                {pdfSuccess ? (
                  <Check className="mr-2 w-4 h-4 text-emerald-400" />
                ) : (
                  <FileText
                    className={`mr-2 w-4 h-4 text-accentTeal ${
                      downloadingPdf ? 'animate-pulse' : ''
                    }`}
                  />
                )}
                {downloadingPdf ? 'Preparing PDF...' : pdfSuccess ? 'Downloaded' : 'Resume'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-400 hover:text-white transition-all duration-300 cursor-pointer light:text-slate-600 light:hover:text-slate-950"
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Connections (GitHub, LinkedIn, Email, Phone) */}
            <motion.div
              variants={itemVariants}
              className="mt-10 pt-8 border-t border-slate-900/60 light:border-slate-200/60 flex items-center space-x-6"
            >
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                Connect //
              </span>
              <div className="flex items-center space-x-3 sm:space-x-4">
                {[
                  { href: github, icon: <FaGithub size={18} />, label: 'GitHub', ext: true },
                  { href: linkedin, icon: <FaLinkedin size={18} />, label: 'LinkedIn', ext: true },
                  { href: `mailto:${email}`, icon: <Mail size={18} />, label: 'Email', ext: false },
                  { href: `tel:${phone}`, icon: <Phone size={18} />, label: 'Phone', ext: false },
                ].map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.href}
                    target={item.ext ? '_blank' : undefined}
                    rel={item.ext ? 'noreferrer' : undefined}
                    whileHover={{ y: -4, scale: 1.14, rotateZ: 4 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-lg bg-slate-950/90 border border-slate-800/80 text-slate-400 hover:text-white hover:border-accentTeal/50 hover:shadow-lg hover:shadow-accentTeal/20 transition-colors duration-200 light:bg-slate-50 light:border-slate-200 light:text-slate-600 light:hover:text-slate-950"
                    aria-label={item.label}
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Column: High-Graphics 3D Holographic Gyroscope & Multi-Depth Console */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative mt-10 lg:mt-0"
            initial={{ opacity: 0, scale: 0.88, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Volumetric glowing sphere behind photo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-accentIndigo/25 via-accentCyan/20 to-accentTeal/25 blur-3xl pointer-events-none animate-pulse-slow" />

            {/* Dual Counter-Rotating 3D Gyroscope Rings around Card */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none perspective-1200"
            >
              <div className="w-full h-full rounded-full border border-dashed border-accentCyan/35 orbit-ring-3d relative">
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-accentCyan shadow-lg shadow-cyan-400/80" />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accentIndigo shadow-lg shadow-indigo-500/80" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[470px] h-[470px] pointer-events-none perspective-1200"
            >
              <div className="w-full h-full rounded-full border border-dotted border-accentIndigo/30 orbit-ring-3d-reverse relative">
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-accentTeal shadow-lg shadow-teal-400/80" />
              </div>
            </div>

            <div className="w-full max-w-[350px] relative">
              {/* Floating 3D Satellite Chip - Top Right */}
              <motion.div
                animate={{ y: [0, -10, 0], rotateZ: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-5 -right-5 z-20 items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-accentIndigo/45 shadow-xl shadow-indigo-500/25 backdrop-blur-md light:bg-white light:border-indigo-200"
              >
                <Sparkles size={13} className="text-accentIndigo" />
                <span className="font-mono text-[10px] font-bold text-slate-200 light:text-slate-800">
                  GenAI // GPT-4o
                </span>
              </motion.div>

              {/* Floating 3D Satellite Chip - Bottom Left */}
              <motion.div
                animate={{ y: [0, 10, 0], rotateZ: [0, -2, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:flex absolute -bottom-4 -left-5 z-20 items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-accentTeal/45 shadow-xl shadow-teal-500/25 backdrop-blur-md light:bg-white light:border-teal-200"
              >
                <Layers size={13} className="text-accentTeal" />
                <span className="font-mono text-[10px] font-bold text-slate-200 light:text-slate-800">
                  6+ Projects
                </span>
              </motion.div>

              {/* Floating 3D Satellite Chip - Middle Left */}
              <motion.div
                animate={{ x: [0, -6, 0], y: [0, 5, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="hidden sm:flex absolute top-1/2 -left-8 z-20 items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/95 border border-accentCyan/40 shadow-xl shadow-cyan-500/20 backdrop-blur-md light:bg-white light:border-cyan-200"
              >
                <Zap size={12} className="text-accentCyan" />
                <span className="font-mono text-[10px] font-bold text-slate-200 light:text-slate-800">
                  FastAPI
                </span>
              </motion.div>

              <Tilt3DCard
                maxTilt={11}
                className="group rounded-2xl border border-slate-800/90 bg-slate-950/85 backdrop-blur-xl p-5 shadow-2xl shadow-indigo-500/15 hover:border-accentCyan/55 transition-colors duration-300 light:bg-white light:border-slate-200 light:shadow-slate-200/80"
              >
                {/* Fake Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-900 light:border-slate-100">
                  <div className="flex space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 select-none flex items-center space-x-1">
                    <Cpu size={11} className="text-accentCyan animate-spin" style={{ animationDuration: '8s' }} />
                    <span>profile_3d.sh</span>
                  </span>
                </div>

                {/* Photo Area with Holographic Scanline */}
                <div className="relative mt-5 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 aspect-square shadow-xl light:bg-slate-50 light:border-slate-100">
                  <img
                    src="/profile_img.png"
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/profile.kpg.jpg';
                    }}
                  />

                  {/* Holographic Scanline Sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-accentCyan/20 to-transparent holo-scanline"
                  />

                  {/* Floating terminal indicator */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-slate-950/85 border border-slate-800/80 rounded-md backdrop-blur-sm font-mono text-[9px] text-accentTeal tracking-wide flex items-center space-x-1 select-none">
                    <Code size={10} className="animate-pulse" />
                    <span>full_stack.3d</span>
                  </div>
                </div>

                {/* Console log outputs */}
                <div className="mt-5 space-y-2 text-left font-mono text-xs select-none">
                  <div className="flex items-start space-x-1">
                    <span className="text-accentTeal">&gt;</span>
                    <span className="text-slate-400 light:text-slate-500">Mubashir.stack</span>
                  </div>
                  <div className="text-slate-300 light:text-slate-700 pl-4 font-semibold">
                    ['React', 'FastAPI', 'GenAI']
                  </div>
                  <div className="flex items-start space-x-1">
                    <span className="text-accentIndigo">&gt;</span>
                    <span className="text-slate-400 light:text-slate-500">Mubashir.location</span>
                  </div>
                  <div className="text-accentTeal pl-4">"{location}"</div>
                </div>
              </Tilt3DCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
