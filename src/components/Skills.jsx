import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, BarChart3, Brain, Wrench, Cloud } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard, Reveal3D } from './Tilt3DCard';

const iconMap = {
  Terminal: Terminal,
  Cpu: Cpu,
  Database: Database,
  BarChart3: BarChart3,
  Brain: Brain,
  Wrench: Wrench,
  Cloud: Cloud,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="py-20 border-t border-slate-900/60 light:border-slate-200/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-accentTeal tracking-widest uppercase font-semibold mb-2 block">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-950 tracking-tight">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentIndigo to-accentCyan">
              Skills
            </span>
          </h2>
          <div className="w-12 h-1 bg-accentTeal mx-auto mt-4 rounded-full" />
        </Reveal3D>

        {/* 3D Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {skills.map((group, index) => {
            const IconComponent = iconMap[group.icon] || Terminal;
            return (
              <Reveal3D key={index} delay={index * 0.06} className="h-full">
                <Tilt3DCard
                  maxTilt={9}
                  className="group p-6 rounded-xl border border-slate-800/80 bg-slate-950/55 backdrop-blur shadow-xl hover:border-accentTeal/45 hover:shadow-2xl hover:shadow-accentTeal/10 transition-colors duration-300 light:bg-white light:border-slate-200 light:shadow-slate-100"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center pb-4 mb-4 border-b border-slate-900 light:border-slate-100">
                      <motion.div
                        whileHover={{ rotateY: 180 }}
                        transition={{ duration: 0.5 }}
                        className="p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-accentTeal light:bg-slate-50 light:border-slate-200"
                      >
                        <IconComponent size={20} />
                      </motion.div>
                      <h4 className="text-base font-bold text-slate-100 light:text-slate-800 ml-3">
                        {group.category}
                      </h4>
                    </div>

                    {/* Skill Pills with 3D Pop */}
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((skill, sIdx) => (
                        <motion.span
                          key={sIdx}
                          whileHover={{ scale: 1.08, y: -2 }}
                          className="font-mono text-xs px-3 py-1.5 rounded-md bg-slate-900/75 border border-slate-800/80 hover:border-accentTeal/60 text-slate-300 hover:text-white transition-colors duration-200 select-none light:bg-slate-50 light:border-slate-200 light:text-slate-700 light:hover:border-accentTeal/50 light:hover:text-accentTeal"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
