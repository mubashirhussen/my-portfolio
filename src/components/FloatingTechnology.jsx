import React, { forwardRef } from 'react';
import {
  SiPython,
  SiFlask,
  SiFastapi,
  SiPandas,
  SiNumpy,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiJupyter,
  SiC,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

/**
 * Renders recognizable official brand logos where available,
 * and clean abstract SVG representations for conceptual technologies.
 */
function TechGlyph({ techKey, color }) {
  const iconProps = { size: 22, style: { color } };

  switch (techKey) {
    case 'python':
      return <SiPython {...iconProps} />;
    case 'java':
      return <FaJava {...iconProps} />;
    case 'c':
      return <SiC {...iconProps} />;
    case 'flask':
      return <SiFlask {...iconProps} />;
    case 'fastapi':
      return <SiFastapi {...iconProps} />;
    case 'pandas':
      return <SiPandas {...iconProps} />;
    case 'numpy':
      return <SiNumpy {...iconProps} />;
    case 'mysql':
      return <SiMysql {...iconProps} />;
    case 'mongodb':
      return <SiMongodb {...iconProps} />;
    case 'git':
      return <SiGit {...iconProps} />;
    case 'github':
      return <SiGithub {...iconProps} />;
    case 'postman':
      return <SiPostman {...iconProps} />;
    case 'vscode':
      return <VscVscode {...iconProps} />;
    case 'jupyter':
      return <SiJupyter {...iconProps} />;

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.8">
          <ellipse cx="12" cy="5" rx="7" ry="2.6" />
          <path d="M5 5v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6V5" />
          <path d="M5 11v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6v-6" />
        </svg>
      );
    case 'rest-api':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.8">
          <circle cx="5" cy="12" r="2.3" />
          <circle cx="19" cy="6" r="2.3" />
          <circle cx="19" cy="18" r="2.3" />
          <path d="M7.2 11.1L16.8 6.9M7.2 12.9L16.8 17.1" />
        </svg>
      );
    case 'tfidf':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.9">
          <path d="M4 19V11M9.3 19V6M14.7 19V9M20 19V4" strokeLinecap="round" />
        </svg>
      );
    case 'sentence-transformers':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.65">
          <circle cx="5" cy="7" r="1.8" />
          <circle cx="5" cy="17" r="1.8" />
          <circle cx="12" cy="5" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="12" cy="19" r="1.8" />
          <circle cx="19" cy="12" r="2" />
          <path d="M6.8 7l3.4-1.6M6.8 7l3.4 4.5M6.8 17l3.4-4.5M6.8 17l3.4 1.6M13.8 5.4l3.6 5.4M13.8 12h3.2M13.8 18.6l3.6-5.4" />
        </svg>
      );
    case 'cosine':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.85">
          <path d="M4 19L19 19M4 19L15 5" strokeLinecap="round" />
          <path d="M10.5 19a6.5 6.5 0 0 0-2.4-5.1" strokeLinecap="round" />
        </svg>
      );
    case 'mpnet':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.8">
          <path d="M3 12c2.5-6 5-6 7.5 0s5 6 7.5 0 2.5-3 3-1" strokeLinecap="round" />
          <circle cx="12" cy="12" r="8.5" strokeOpacity="0.4" strokeDasharray="3 3" />
        </svg>
      );
    case 'unit-testing':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.8">
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
          <path d="M9 12.2l2 2 4-4.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'debugging':
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.8">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" strokeLinecap="round" />
        </svg>
      );
    case 'optimization':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke={color} strokeWidth="1.85">
          <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" strokeLinejoin="round" />
        </svg>
      );
  }
}

/**
 * Long-form, high-clarity glassmorphic floating skill card controlled via ref
 * by the 60fps cursor-proximity & section-aware physics loop.
 */
const FloatingTechnology = forwardRef(function FloatingTechnology(
  {
    techKey,
    label,
    category,
    color = '#22d3ee',
    accentBg = 'rgba(34, 211, 238, 0.14)',
    glow = 'rgba(34, 211, 238, 0.35)',
    darkMode = true,
    className = '',
    sheenDelay = 0,
  },
  ref
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none fixed top-0 left-0 will-change-transform ${className}`}
      style={{
        transition: 'opacity 0.25s ease',
      }}
    >
      <div
        className="tech-float-node relative overflow-hidden flex items-center gap-3 min-w-[175px] sm:min-w-[205px] px-3.5 py-2.5 rounded-2xl border backdrop-blur-md"
        style={{
          background: darkMode
            ? 'linear-gradient(135deg, rgba(10, 15, 32, 0.86) 0%, rgba(17, 24, 39, 0.66) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(241, 245, 249, 0.84) 100%)',
          borderColor: darkMode ? `${color}48` : `${color}55`,
          boxShadow: darkMode
            ? `0 12px 32px -8px rgba(2, 6, 23, 0.85), 0 0 22px -6px ${glow}`
            : `0 10px 26px -8px rgba(15, 23, 42, 0.14), 0 0 16px -6px ${glow}`,
        }}
      >
        {/* Automated glossy sheen sweep */}
        <div
          className="tech-sheen pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          style={{ animationDelay: `${sheenDelay}s` }}
        />

        {/* Colored neon left accent bar */}
        <span
          className="w-1 h-8 rounded-full flex-shrink-0"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
          }}
        />

        {/* Crisp glowing icon container */}
        <div
          className={`flex items-center justify-center w-9 h-9 rounded-xl border flex-shrink-0 ${
            darkMode ? 'bg-slate-950/90' : 'bg-white'
          }`}
          style={{
            borderColor: `${color}55`,
            boxShadow: `inset 0 0 12px -4px ${glow}, 0 0 10px -4px ${glow}`,
          }}
        >
          <TechGlyph techKey={techKey} color={color} />
        </div>

        {/* Crisp text + colored category tag */}
        <div className="flex-1 min-w-0 leading-tight">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-sans text-xs sm:text-[13px] font-bold tracking-tight whitespace-nowrap ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {label}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 6px ${color}`,
              }}
            />
          </div>
          {category && (
            <span
              className="inline-block mt-1 font-mono text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
              style={{
                color,
                backgroundColor: accentBg,
              }}
            >
              {category}
            </span>
          )}
        </div>
      </div>
    </div>
  );
});

export default FloatingTechnology;
