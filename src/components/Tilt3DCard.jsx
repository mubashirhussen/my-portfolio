import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Interactive 3D Perspective Tilt Card with Spring Physics and Dynamic Glare.
 * Uses y-lift instead of fractional scale transforms so all text inside stays razor-sharp.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  onClick,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(
        1
      )}%, rgba(56, 189, 248, 0.14), rgba(99, 102, 241, 0.06) 38%, transparent 72%)`
  );

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: '1200px' }} className="w-full h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
        }}
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`relative w-full h-full ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-triggered Reveal wrapper.
 * Settles cleanly at x: 0, y: 0 without persistent 3D perspective transforms
 * so typography remains crisp and subpixel-antialiased.
 */
export function Reveal3D({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const initialMap = {
    up: { opacity: 0, y: 26 },
    left: { opacity: 0, x: -30 },
    right: { opacity: 0, x: 30 },
    zoom: { opacity: 0, y: 20 },
  };

  return (
    <motion.div
      initial={initialMap[direction] || initialMap.up}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
