import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building2, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard, Reveal3D } from './Tilt3DCard';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 border-t border-slate-900/60 light:border-slate-200/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-accentTeal tracking-widest uppercase font-semibold mb-2 block">
            History
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-950 tracking-tight">
            Work{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentIndigo to-accentCyan">
              Experience
            </span>
          </h2>
          <div className="w-12 h-1 bg-accentTeal mx-auto mt-4 rounded-full" />
        </Reveal3D>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto text-left">
          {/* Vertical glowing connector line */}
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accentIndigo/60 via-accentTeal/50 to-accentCyan/40 light:bg-slate-200 -translate-x-1/2" />

          {/* Timeline cards */}
          <div className="space-y-12">
            {experience.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className="relative flex flex-col sm:flex-row sm:justify-between items-start"
                >
                  {/* 3D Animated Circle node indicator with pulsing radar halo */}
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-950 border border-accentTeal/60 flex items-center justify-center text-accentTeal z-10 shadow-lg shadow-accentTeal/30 light:bg-white light:border-slate-200"
                  >
                    <span className="absolute inset-0 rounded-full bg-accentTeal/25 animate-ping" />
                    <Briefcase size={14} className="relative z-10" />
                  </motion.div>

                  {/* 3D Details block */}
                  <div
                    className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${
                      isEven ? 'sm:text-right' : 'sm:order-last'
                    }`}
                  >
                    <Reveal3D direction={isEven ? 'left' : 'right'} delay={0.05}>
                      <Tilt3DCard
                        maxTilt={8}
                        className="group p-6 rounded-2xl border border-slate-800/80 bg-slate-950/55 backdrop-blur shadow-xl hover:border-accentCyan/40 transition-colors duration-300 light:bg-white light:border-slate-200 light:shadow-slate-100"
                      >
                        <div>
                          {/* Metadata */}
                          <div
                            className={`flex flex-col mb-4 ${
                              isEven ? 'sm:items-end' : 'sm:items-start'
                            }`}
                          >
                            <div className="flex items-center space-x-1.5 text-slate-500 mb-1">
                              <Calendar size={12} className="text-slate-400" />
                              <span className="font-mono text-xs font-semibold">{exp.period}</span>
                            </div>

                            <h4 className="text-base sm:text-lg font-bold text-white light:text-slate-900">
                              {exp.role}
                            </h4>

                            <div className="flex items-center space-x-1 text-accentTeal font-medium text-sm mt-1">
                              <Building2 size={12} />
                              <span>{exp.company}</span>
                            </div>
                          </div>

                          {/* Detail points */}
                          <ul
                            className={`space-y-2 text-xs sm:text-sm text-slate-400 light:text-slate-600 ${
                              isEven ? 'sm:text-right' : 'text-left'
                            }`}
                          >
                            {exp.details.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className={`flex items-start ${
                                  isEven
                                    ? 'sm:flex-row-reverse sm:text-right'
                                    : 'text-left'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-accentTeal mt-2 flex-shrink-0 ${
                                    isEven ? 'sm:ml-3 sm:mr-0 mr-3 ml-0' : 'mr-3'
                                  }`}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Tilt3DCard>
                    </Reveal3D>
                  </div>

                  {/* Spacer */}
                  <div className="hidden sm:block w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
