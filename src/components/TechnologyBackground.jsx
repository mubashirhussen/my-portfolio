import React, { useEffect, useRef, useState } from 'react';
import ParticleBackground from './ParticleBackground';
import FloatingTechnology from './FloatingTechnology';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'certifications',
  'contact',
];

const SECTION_LIGHTING = [
  { glow1: 'bg-indigo-600/14', glow2: 'bg-cyan-500/12', glow3: 'bg-purple-600/12' }, // home
  { glow1: 'bg-teal-500/14', glow2: 'bg-indigo-500/12', glow3: 'bg-cyan-600/10' },   // about
  { glow1: 'bg-cyan-500/15', glow2: 'bg-purple-600/12', glow3: 'bg-blue-600/12' },   // skills
  { glow1: 'bg-purple-600/14', glow2: 'bg-teal-500/13', glow3: 'bg-indigo-600/12' }, // projects
  { glow1: 'bg-blue-600/14', glow2: 'bg-cyan-500/12', glow3: 'bg-teal-500/10' },     // experience
  { glow1: 'bg-amber-500/10', glow2: 'bg-indigo-600/13', glow3: 'bg-cyan-500/12' },  // certifications
  { glow1: 'bg-emerald-500/12', glow2: 'bg-indigo-600/13', glow3: 'bg-cyan-500/12' },// contact
];

/**
 * All 23 technologies from the resume with 3D depth, roaming orbits,
 * cursor-parallel drift sensitivity, and cursor-proximity physics.
 */
const ROAMING_TECH_NODES = [
  // Programming Languages
  {
    techKey: 'python',
    label: 'Python',
    category: 'Language',
    color: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    glow: 'rgba(56, 189, 248, 0.42)',
    baseX: 0.08,
    baseY: 0.14,
    orbitRx: 0.18,
    orbitRy: 0.1,
    speedX: 0.24,
    speedY: 0.19,
    phase: 0.2,
    depth: 1.05,
    baseOpacity: 0.72,
    mobileVisible: true,
  },
  {
    techKey: 'java',
    label: 'Java',
    category: 'Language',
    color: '#fb923c',
    accentBg: 'rgba(251, 146, 60, 0.14)',
    glow: 'rgba(251, 146, 60, 0.38)',
    baseX: 0.76,
    baseY: 0.72,
    orbitRx: 0.16,
    orbitRy: 0.12,
    speedX: 0.2,
    speedY: 0.23,
    phase: 1.4,
    depth: 0.85,
    baseOpacity: 0.62,
    mobileVisible: false,
  },
  {
    techKey: 'sql',
    label: 'SQL',
    category: 'Query Engine',
    color: '#22d3ee',
    accentBg: 'rgba(34, 211, 238, 0.14)',
    glow: 'rgba(34, 211, 238, 0.4)',
    baseX: 0.14,
    baseY: 0.78,
    orbitRx: 0.2,
    orbitRy: 0.11,
    speedX: 0.22,
    speedY: 0.17,
    phase: 2.5,
    depth: 0.95,
    baseOpacity: 0.68,
    mobileVisible: true,
  },
  {
    techKey: 'c',
    label: 'C Programming',
    category: 'Language',
    color: '#60a5fa',
    accentBg: 'rgba(96, 165, 250, 0.14)',
    glow: 'rgba(96, 165, 250, 0.36)',
    baseX: 0.48,
    baseY: 0.22,
    orbitRx: 0.19,
    orbitRy: 0.12,
    speedX: 0.18,
    speedY: 0.21,
    phase: 3.1,
    depth: 0.7,
    baseOpacity: 0.56,
    mobileVisible: false,
  },

  // Backend & Python Technologies
  {
    techKey: 'fastapi',
    label: 'FastAPI',
    category: 'Backend API',
    color: '#14b8a6',
    accentBg: 'rgba(20, 184, 166, 0.15)',
    glow: 'rgba(20, 184, 166, 0.42)',
    baseX: 0.74,
    baseY: 0.15,
    orbitRx: 0.18,
    orbitRy: 0.11,
    speedX: 0.25,
    speedY: 0.2,
    phase: 0.9,
    depth: 1.1,
    baseOpacity: 0.72,
    mobileVisible: true,
  },
  {
    techKey: 'flask',
    label: 'Flask',
    category: 'Backend',
    color: '#e2e8f0',
    accentBg: 'rgba(226, 232, 240, 0.14)',
    glow: 'rgba(148, 163, 184, 0.34)',
    baseX: 0.1,
    baseY: 0.45,
    orbitRx: 0.17,
    orbitRy: 0.13,
    speedX: 0.21,
    speedY: 0.18,
    phase: 4.0,
    depth: 0.8,
    baseOpacity: 0.6,
    mobileVisible: false,
  },
  {
    techKey: 'rest-api',
    label: 'REST APIs',
    category: 'Architecture',
    color: '#2dd4bf',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    glow: 'rgba(45, 212, 191, 0.36)',
    baseX: 0.66,
    baseY: 0.54,
    orbitRx: 0.19,
    orbitRy: 0.12,
    speedX: 0.19,
    speedY: 0.24,
    phase: 1.9,
    depth: 0.75,
    baseOpacity: 0.58,
    mobileVisible: false,
  },
  {
    techKey: 'pandas',
    label: 'Pandas',
    category: 'Data Analysis',
    color: '#818cf8',
    accentBg: 'rgba(129, 140, 248, 0.15)',
    glow: 'rgba(129, 140, 248, 0.4)',
    baseX: 0.78,
    baseY: 0.84,
    orbitRx: 0.17,
    orbitRy: 0.09,
    speedX: 0.23,
    speedY: 0.19,
    phase: 5.1,
    depth: 0.95,
    baseOpacity: 0.66,
    mobileVisible: true,
  },
  {
    techKey: 'numpy',
    label: 'NumPy',
    category: 'Scientific',
    color: '#0ea5e9',
    accentBg: 'rgba(14, 165, 233, 0.15)',
    glow: 'rgba(14, 165, 233, 0.38)',
    baseX: 0.72,
    baseY: 0.32,
    orbitRx: 0.15,
    orbitRy: 0.12,
    speedX: 0.2,
    speedY: 0.22,
    phase: 2.8,
    depth: 0.8,
    baseOpacity: 0.6,
    mobileVisible: false,
  },

  // Databases
  {
    techKey: 'mongodb',
    label: 'MongoDB',
    category: 'NoSQL DB',
    color: '#22c55e',
    accentBg: 'rgba(34, 197, 94, 0.15)',
    glow: 'rgba(34, 197, 94, 0.42)',
    baseX: 0.8,
    baseY: 0.48,
    orbitRx: 0.16,
    orbitRy: 0.13,
    speedX: 0.22,
    speedY: 0.2,
    phase: 3.7,
    depth: 1.0,
    baseOpacity: 0.68,
    mobileVisible: true,
  },
  {
    techKey: 'mysql',
    label: 'MySQL',
    category: 'Relational DB',
    color: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    glow: 'rgba(56, 189, 248, 0.38)',
    baseX: 0.12,
    baseY: 0.62,
    orbitRx: 0.18,
    orbitRy: 0.12,
    speedX: 0.19,
    speedY: 0.21,
    phase: 4.6,
    depth: 0.85,
    baseOpacity: 0.62,
    mobileVisible: false,
  },

  // Artificial Intelligence & Machine Learning
  {
    techKey: 'sentence-transformers',
    label: 'Sentence Transformers',
    category: 'AI / NLP',
    color: '#a855f7',
    accentBg: 'rgba(168, 85, 247, 0.16)',
    glow: 'rgba(168, 85, 247, 0.42)',
    baseX: 0.22,
    baseY: 0.26,
    orbitRx: 0.18,
    orbitRy: 0.12,
    speedX: 0.21,
    speedY: 0.18,
    phase: 1.1,
    depth: 1.05,
    baseOpacity: 0.68,
    mobileVisible: true,
  },
  {
    techKey: 'tfidf',
    label: 'TF-IDF',
    category: 'NLP Vector',
    color: '#c084fc',
    accentBg: 'rgba(192, 132, 252, 0.15)',
    glow: 'rgba(192, 132, 252, 0.36)',
    baseX: 0.52,
    baseY: 0.14,
    orbitRx: 0.2,
    orbitRy: 0.1,
    speedX: 0.17,
    speedY: 0.23,
    phase: 5.7,
    depth: 0.7,
    baseOpacity: 0.54,
    mobileVisible: false,
  },
  {
    techKey: 'cosine',
    label: 'Cosine Similarity',
    category: 'ML Metric',
    color: '#06b6d4',
    accentBg: 'rgba(6, 182, 212, 0.15)',
    glow: 'rgba(6, 182, 212, 0.38)',
    baseX: 0.42,
    baseY: 0.72,
    orbitRx: 0.2,
    orbitRy: 0.11,
    speedX: 0.22,
    speedY: 0.18,
    phase: 2.2,
    depth: 0.85,
    baseOpacity: 0.6,
    mobileVisible: false,
  },
  {
    techKey: 'mpnet',
    label: 'all-mpnet-base-v2',
    category: 'Embeddings',
    color: '#e879f9',
    accentBg: 'rgba(232, 121, 249, 0.15)',
    glow: 'rgba(232, 121, 249, 0.38)',
    baseX: 0.3,
    baseY: 0.42,
    orbitRx: 0.18,
    orbitRy: 0.13,
    speedX: 0.18,
    speedY: 0.22,
    phase: 0.6,
    depth: 0.75,
    baseOpacity: 0.56,
    mobileVisible: false,
  },

  // Developer Tools
  {
    techKey: 'github',
    label: 'GitHub',
    category: 'DevOps / Git',
    color: '#e2e8f0',
    accentBg: 'rgba(226, 232, 240, 0.14)',
    glow: 'rgba(148, 163, 184, 0.36)',
    baseX: 0.45,
    baseY: 0.52,
    orbitRx: 0.2,
    orbitRy: 0.14,
    speedX: 0.23,
    speedY: 0.19,
    phase: 3.4,
    depth: 0.9,
    baseOpacity: 0.64,
    mobileVisible: true,
  },
  {
    techKey: 'git',
    label: 'Git',
    category: 'Version Control',
    color: '#f97316',
    accentBg: 'rgba(249, 115, 22, 0.15)',
    glow: 'rgba(249, 115, 22, 0.38)',
    baseX: 0.28,
    baseY: 0.85,
    orbitRx: 0.18,
    orbitRy: 0.09,
    speedX: 0.2,
    speedY: 0.21,
    phase: 4.3,
    depth: 0.8,
    baseOpacity: 0.6,
    mobileVisible: false,
  },
  {
    techKey: 'postman',
    label: 'Postman',
    category: 'API Testing',
    color: '#fb923c',
    accentBg: 'rgba(251, 146, 60, 0.15)',
    glow: 'rgba(251, 146, 60, 0.38)',
    baseX: 0.62,
    baseY: 0.22,
    orbitRx: 0.17,
    orbitRy: 0.12,
    speedX: 0.19,
    speedY: 0.22,
    phase: 1.7,
    depth: 0.78,
    baseOpacity: 0.58,
    mobileVisible: false,
  },
  {
    techKey: 'vscode',
    label: 'VS Code',
    category: 'IDE',
    color: '#3b82f6',
    accentBg: 'rgba(59, 130, 246, 0.15)',
    glow: 'rgba(59, 130, 246, 0.4)',
    baseX: 0.58,
    baseY: 0.4,
    orbitRx: 0.19,
    orbitRy: 0.13,
    speedX: 0.21,
    speedY: 0.18,
    phase: 5.4,
    depth: 0.88,
    baseOpacity: 0.62,
    mobileVisible: false,
  },
  {
    techKey: 'jupyter',
    label: 'Jupyter Notebook',
    category: 'ML Workspace',
    color: '#f59e0b',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    glow: 'rgba(245, 158, 11, 0.38)',
    baseX: 0.56,
    baseY: 0.64,
    orbitRx: 0.18,
    orbitRy: 0.12,
    speedX: 0.17,
    speedY: 0.2,
    phase: 2.9,
    depth: 0.72,
    baseOpacity: 0.56,
    mobileVisible: false,
  },

  // Testing & Debugging
  {
    techKey: 'unit-testing',
    label: 'Unit Testing',
    category: 'Quality',
    color: '#10b981',
    accentBg: 'rgba(16, 185, 129, 0.15)',
    glow: 'rgba(16, 185, 129, 0.38)',
    baseX: 0.32,
    baseY: 0.12,
    orbitRx: 0.17,
    orbitRy: 0.09,
    speedX: 0.22,
    speedY: 0.19,
    phase: 4.9,
    depth: 0.82,
    baseOpacity: 0.58,
    mobileVisible: false,
  },
  {
    techKey: 'debugging',
    label: 'Debugging',
    category: 'Diagnostics',
    color: '#f43f5e',
    accentBg: 'rgba(244, 63, 94, 0.15)',
    glow: 'rgba(244, 63, 94, 0.38)',
    baseX: 0.55,
    baseY: 0.82,
    orbitRx: 0.19,
    orbitRy: 0.1,
    speedX: 0.2,
    speedY: 0.24,
    phase: 0.4,
    depth: 0.78,
    baseOpacity: 0.56,
    mobileVisible: false,
  },
  {
    techKey: 'optimization',
    label: 'Code Optimization',
    category: 'Performance',
    color: '#22d3ee',
    accentBg: 'rgba(34, 211, 238, 0.15)',
    glow: 'rgba(34, 211, 238, 0.4)',
    baseX: 0.2,
    baseY: 0.34,
    orbitRx: 0.18,
    orbitRy: 0.12,
    speedX: 0.24,
    speedY: 0.21,
    phase: 3.9,
    depth: 0.92,
    baseOpacity: 0.64,
    mobileVisible: true,
  },
];

/**
 * Interactive Digital Universe Background:
 * - Real-time 60fps cursor-proximity repulsion (skills move away when cursor comes near)
 * - Dynamic cursor-parallel multi-depth parallax flow
 * - Section-aware directional shifts & volumetric lighting transitions as you scroll
 */
export default function TechnologyBackground({ darkMode = true }) {
  const nodeRefs = useRef([]);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const activeSectionRef = useRef(0);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;

    const pointer = {
      x: vw * 0.5,
      y: vh * 0.5,
      smoothX: vw * 0.5,
      smoothY: vh * 0.5,
      normX: 0,
      normY: 0,
      smoothNormX: 0,
      smoothNormY: 0,
      active: false,
    };

    let scrollY = window.scrollY;
    let smoothScrollY = window.scrollY;
    let smoothSectionShift = 0;

    // Physics state per floating technology card
    const phys = ROAMING_TECH_NODES.map(() => ({
      pushX: 0,
      pushY: 0,
      velX: 0,
      velY: 0,
    }));

    const detectActiveSection = () => {
      const probe = window.scrollY + window.innerHeight * 0.38;
      let matched = 0;
      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && probe >= el.offsetTop) {
          matched = i;
        }
      }
      if (matched !== activeSectionRef.current) {
        activeSectionRef.current = matched;
        setActiveSectionIdx(matched);
      }
    };

    const handleResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      detectActiveSection();
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.normX = (e.clientX / vw - 0.5) * 2;
      pointer.normY = (e.clientY / vh - 0.5) * 2;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      detectActiveSection();
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
    };

    detectActiveSection();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    motionQuery.addEventListener?.('change', handleMotionChange);

    let animId;
    let t = 0;

    const tick = () => {
      if (!prefersReduced) {
        t += 0.014;
      }

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14;
      pointer.smoothNormX += (pointer.normX - pointer.smoothNormX) * 0.08;
      pointer.smoothNormY += (pointer.normY - pointer.smoothNormY) * 0.08;
      smoothScrollY += (scrollY - smoothScrollY) * 0.1;

      const targetSectionShift = activeSectionRef.current;
      smoothSectionShift += (targetSectionShift - smoothSectionShift) * 0.04;

      const cardWidth = vw < 640 ? 175 : 205;
      const cardHeight = 58;
      const proximityRadius = vw < 768 ? 160 : 240;

      for (let i = 0; i < ROAMING_TECH_NODES.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const node = ROAMING_TECH_NODES[i];
        const st = phys[i];

        // 1. Continuous ambient roaming orbit across viewport
        const roamX = Math.sin(t * node.speedX + node.phase) * node.orbitRx * vw;
        const roamY = Math.cos(t * node.speedY + node.phase * 1.3) * node.orbitRy * vh;

        // 2. Dynamic cursor-parallel drift (moves parallel to cursor movement)
        const parallelX = pointer.smoothNormX * 68 * node.depth;
        const parallelY = pointer.smoothNormY * 48 * node.depth;

        // 3. Section-aware directional shift + seamless vertical scroll parallax wrap
        const sectionShiftX = Math.sin(smoothSectionShift * 1.15 + i * 0.7) * 55 * node.depth;
        const rawY = node.baseY * vh + roamY - smoothScrollY * 0.18 * node.depth;
        const wrapH = vh + 150;
        const wrappedY = (((rawY + 75) % wrapH) + wrapH) % wrapH - 75;

        const baseScreenX = Math.max(
          10,
          Math.min(vw - cardWidth - 10, node.baseX * vw + roamX + parallelX + sectionShiftX)
        );
        const baseScreenY = wrappedY + parallelY;

        // 4. Real-time cursor proximity physics (dodges smoothly when cursor nears)
        const centerX = baseScreenX + cardWidth * 0.5 + st.pushX;
        const centerY = baseScreenY + cardHeight * 0.5 + st.pushY;

        let targetPushX = 0;
        let targetPushY = 0;
        let nearFactor = 0;

        if (pointer.active && !prefersReduced) {
          const dx = centerX - pointer.smoothX;
          const dy = centerY - pointer.smoothY;
          const dist = Math.hypot(dx, dy);

          if (dist < proximityRadius) {
            nearFactor = (proximityRadius - dist) / proximityRadius;
            const force = Math.pow(nearFactor, 1.35) * 145;
            targetPushX = (dx / (dist || 1)) * force;
            targetPushY = (dy / (dist || 1)) * force;
          }
        }

        st.velX = (st.velX + (targetPushX - st.pushX) * 0.14) * 0.78;
        st.velY = (st.velY + (targetPushY - st.pushY) * 0.14) * 0.78;
        st.pushX += st.velX;
        st.pushY += st.velY;

        const finalX = Math.max(6, Math.min(vw - cardWidth - 6, baseScreenX + st.pushX));
        const finalY = baseScreenY + st.pushY;
        const tilt = Math.max(-10, Math.min(10, st.velX * 0.55 + Math.sin(t + i) * 1.4));

        el.style.transform = `translate3d(${finalX.toFixed(1)}px, ${finalY.toFixed(
          1
        )}px, 0) rotate(${tilt.toFixed(2)}deg)`;

        const dynamicOpacity = Math.min(
          0.96,
          node.baseOpacity + nearFactor * 0.32
        );
        el.style.opacity = dynamicOpacity.toFixed(2);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      motionQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  const sectionLights = SECTION_LIGHTING[activeSectionIdx] || SECTION_LIGHTING[0];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* 1. 3D Starfield, Neural Mesh & Section-Reactive Geodesic Space */}
      <ParticleBackground darkMode={darkMode} sectionIndex={activeSectionIdx} />

      {/* 2. Section-Reactive Volumetric Ambient Lighting */}
      <div
        className={`absolute -top-24 -left-24 w-[42rem] h-[42rem] rounded-full blur-[130px] transition-colors duration-1000 ${
          darkMode ? sectionLights.glow1 : 'bg-indigo-500/6'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-24 w-[38rem] h-[38rem] rounded-full blur-[130px] transition-colors duration-1000 ${
          darkMode ? sectionLights.glow2 : 'bg-cyan-500/6'
        }`}
      />
      <div
        className={`absolute -bottom-32 left-1/3 w-[40rem] h-[40rem] rounded-full blur-[140px] transition-colors duration-1000 ${
          darkMode ? sectionLights.glow3 : 'bg-purple-500/6'
        }`}
      />

      {/* 3. Subtle transparent code telemetry panels at far corners */}
      <div
        className={`hidden xl:block absolute top-24 left-6 font-mono text-[10px] leading-relaxed ${
          darkMode ? 'text-cyan-400/15' : 'text-slate-600/15'
        }`}
      >
        <div>// SECTION_STREAM :: {SECTION_IDS[activeSectionIdx]?.toUpperCase()}</div>
        <div>embed_model = &quot;all-mpnet-base-v2&quot;</div>
        <div>similarity = cosine(q_vec, doc_vec)</div>
      </div>

      <div
        className={`hidden xl:block absolute bottom-6 right-6 font-mono text-[10px] leading-relaxed text-right ${
          darkMode ? 'text-indigo-400/15' : 'text-slate-600/15'
        }`}
      >
        <div>fastapi.app :: uvicorn --workers 4</div>
        <div>status: 200 OK | mode: interactive_3d</div>
      </div>

      {/* 4. Cursor-Reactive & Section-Aware Floating Resume Skill Cards */}
      <div className="relative w-full h-full">
        {ROAMING_TECH_NODES.map((node, idx) => (
          <FloatingTechnology
            key={node.techKey}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            techKey={node.techKey}
            label={node.label}
            category={node.category}
            color={node.color}
            accentBg={node.accentBg}
            glow={node.glow}
            darkMode={darkMode}
            className={node.mobileVisible ? '' : 'hidden md:block'}
            sheenDelay={(idx * 0.9) % 7}
          />
        ))}
      </div>
    </div>
  );
}
