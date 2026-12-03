import React from 'react';
import { Calendar, GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard, Reveal3D } from './Tilt3DCard';

export default function About() {
  const { aboutNarrative, education } = portfolioData;

  const metrics = [
    { value: '7.7', label: 'CGPA CSE', colorClass: 'text-accentTeal' },
    { value: '4+', label: 'Internships', colorClass: 'text-accentIndigo' },
    { value: '6+', label: 'Projects', colorClass: 'text-accentCyan' },
  ];

  return (
    <section
      id="about"
      className="py-20 border-t border-slate-900/60 light:border-slate-200/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-accentTeal tracking-widest uppercase font-semibold mb-2 block">
            Biography
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-950 tracking-tight">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentIndigo to-accentCyan">
              Me
            </span>
          </h2>
          <div className="w-12 h-1 bg-accentTeal mx-auto mt-4 rounded-full" />
        </Reveal3D>

        {/* Balanced Two-Column Layout (stacks on mobile, 50/50 on tablet, 58/42 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Professional Introduction */}
          <div className="md:col-span-6 lg:col-span-7 min-w-0">
            <Reveal3D
              direction="left"
              className="space-y-6 text-left p-6 sm:p-7 rounded-2xl border border-slate-800/75 bg-slate-950/65 backdrop-blur-md shadow-xl light:bg-white/80 light:border-slate-200"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 light:text-slate-900 tracking-tight leading-snug">
                B.Tech CSE Graduate specializing in Scalable Full Stack Systems
              </h3>
              <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 leading-relaxed">
                {aboutNarrative}
              </p>

              {/* Quick 3D Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-900 light:border-slate-200">
                {metrics.map((metric, idx) => (
                  <Tilt3DCard
                    key={idx}
                    maxTilt={10}
                    className="group p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 light:bg-white light:border-slate-200 shadow-lg hover:border-accentCyan/40 transition-colors duration-200"
                  >
                    <div>
                      <span
                        className={`block font-mono text-xl sm:text-2xl font-bold ${metric.colorClass}`}
                      >
                        {metric.value}
                      </span>
                      <span className="block text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">
                        {metric.label}
                      </span>
                    </div>
                  </Tilt3DCard>
                ))}
              </div>
            </Reveal3D>
          </div>

          {/* Right Column: Education Timeline */}
          <div className="md:col-span-6 lg:col-span-5 min-w-0">
            <Reveal3D direction="right" delay={0.1} className="text-left">
              <Tilt3DCard
                maxTilt={8}
                className="group border border-slate-800/80 bg-slate-950/55 rounded-2xl p-6 sm:p-7 backdrop-blur shadow-xl hover:border-accentIndigo/40 transition-colors duration-300 light:bg-white light:border-slate-200 light:shadow-slate-100"
              >
                <div>
                  <h4 className="text-lg font-bold text-white light:text-slate-900 mb-6 flex items-center">
                    <GraduationCap className="mr-2.5 text-accentTeal w-5 h-5 flex-shrink-0" />
                    Education
                  </h4>

                  <div className="space-y-6">
                    {education.map((edu, idx) => (
                      <div
                        key={idx}
                        className="relative pl-6 border-l-2 border-slate-800 light:border-slate-200"
                      >
                        {/* Timeline Node Marker */}
                        <div className="absolute top-1.5 -left-[7px] w-3 h-3 rounded-full bg-accentIndigo border border-slate-950 shadow-sm shadow-indigo-500 light:border-white" />

                        <div className="flex items-center space-x-2 text-slate-500 mb-1.5">
                          <Calendar size={12} className="text-slate-400 flex-shrink-0" />
                          <span className="font-mono text-xs font-semibold">{edu.period}</span>
                        </div>

                        <h5 className="text-sm sm:text-base font-bold text-slate-200 light:text-slate-800 leading-snug">
                          {edu.degree}
                        </h5>

                        <p className="text-xs sm:text-sm text-accentTeal font-medium mt-1">
                          {edu.institution}
                        </p>

                        <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 mt-2.5 rounded bg-accentIndigo/15 text-accentIndigo border border-accentIndigo/20 font-mono text-[10px] font-semibold uppercase">
                          <Award size={10} className="mr-0.5 flex-shrink-0" />
                          <span>{edu.cgpa}</span>
                        </div>

                        {edu.details && (
                          <p className="text-xs sm:text-sm text-slate-400 light:text-slate-500 mt-3 leading-relaxed">
                            {edu.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
