import React, { useEffect, useRef } from 'react';

/**
 * Futuristic 3D Particle, Neural Network & Geometric Space Canvas.
 * Moves dynamically parallel to the cursor, scatters particles near the cursor,
 * and evolves smoothly as the user scrolls across portfolio sections.
 */
export default function ParticleBackground({ darkMode = true, sectionIndex = 0 }) {
  const canvasRef = useRef(null);
  const sectionIdxRef = useRef(sectionIndex);

  useEffect(() => {
    sectionIdxRef.current = sectionIndex;
  }, [sectionIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const targetRot = { x: 0.2, y: 0.35 };
    const currentRot = { x: 0.2, y: 0.35 };
    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    const smoothPointer = { x: width * 0.5, y: height * 0.5 };
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let smoothCoreX = width * 0.78;

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      targetRot.y = nx * 0.75;
      targetRot.x = -ny * 0.5;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-28, Math.min(28, delta * 0.35));
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    motionQuery.addEventListener?.('change', handleMotionChange);

    // 3D Geodesic Icosahedron Wireframe
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const icoVerts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });
    const icoEdges = [];
    for (let i = 0; i < icoVerts.length; i++) {
      for (let j = i + 1; j < icoVerts.length; j++) {
        const dist = Math.hypot(
          icoVerts[i].x - icoVerts[j].x,
          icoVerts[i].y - icoVerts[j].y,
          icoVerts[i].z - icoVerts[j].z
        );
        if (dist < 1.15) icoEdges.push([i, j]);
      }
    }

    // 3D Particle Starfield + Neural Nodes
    const particleCount = width < 768 ? 50 : 105;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 1850,
      y: (Math.random() - 0.5) * 1150,
      z: Math.random() * 1300 + 80,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      vz: -(Math.random() * 0.7 + 0.22),
      pushX: 0,
      pushY: 0,
      size: Math.random() * 2.1 + 0.9,
      hueType: Math.random() > 0.55 ? 'indigo' : Math.random() > 0.5 ? 'cyan' : 'teal',
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const ringPoints = 56;
    const fov = 720;
    let time = 0;

    const rotatePoint3D = (p, rx, ry, rz) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x1 * cosZ - y2 * sinZ;
      const y3 = y2 * cosZ + x1 * sinZ;
      return { x: x3, y: y3, z: z2 };
    };

    const sectionCorePositions = [0.78, 0.22, 0.76, 0.25, 0.78, 0.24, 0.74];

    const drawFrame = () => {
      if (!prefersReduced) {
        time += 0.008;
        scrollBoost *= 0.92;
      } else {
        scrollBoost = 0;
      }

      currentRot.x += (targetRot.x - currentRot.x) * 0.06;
      currentRot.y += (targetRot.y - currentRot.y) * 0.06;
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.12;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.12;

      ctx.clearRect(0, 0, width, height);

      const palette = darkMode
        ? {
            indigo: '129, 140, 248',
            cyan: '34, 211, 238',
            teal: '45, 212, 191',
            wireAlpha: 0.22,
            nodeAlpha: 0.82,
            lineAlpha: 0.15,
          }
        : {
            indigo: '79, 70, 229',
            cyan: '8, 145, 178',
            teal: '13, 148, 136',
            wireAlpha: 0.13,
            nodeAlpha: 0.48,
            lineAlpha: 0.09,
          };

      const projected = [];
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!prefersReduced) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.z += pt.vz - scrollBoost * 0.85;

          if (pt.z < 50) {
            pt.z = 1360;
            pt.x = (Math.random() - 0.5) * 1850;
            pt.y = (Math.random() - 0.5) * 1150;
          } else if (pt.z > 1380) {
            pt.z = 60;
          }
        }

        const camRotated = rotatePoint3D(
          { x: pt.x, y: pt.y, z: pt.z - 550 },
          currentRot.x * 0.32,
          currentRot.y * 0.32,
          0
        );
        const depth = camRotated.z + 650;
        if (depth <= 20) continue;

        const scale = fov / depth;
        let sx = width / 2 + camRotated.x * scale;
        let sy = height / 2 + camRotated.y * scale;

        // Cursor proximity scattering for stars/particles
        if (pointer.active && !prefersReduced) {
          const dx = sx - smoothPointer.x;
          const dy = sy - smoothPointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            const repel = ((170 - dist) / 170) * 48;
            pt.pushX += ((dx / (dist || 1)) * repel - pt.pushX) * 0.18;
            pt.pushY += ((dy / (dist || 1)) * repel - pt.pushY) * 0.18;
          } else {
            pt.pushX *= 0.9;
            pt.pushY *= 0.9;
          }
        } else {
          pt.pushX *= 0.9;
          pt.pushY *= 0.9;
        }

        sx += pt.pushX;
        sy += pt.pushY;

        if (sx < -100 || sx > width + 100 || sy < -100 || sy > height + 100) continue;

        const pulse = 0.8 + 0.2 * Math.sin(time * 2 + pt.pulseOffset);
        const alpha =
          Math.max(0.08, Math.min(0.88, (1 - depth / 1450) * palette.nodeAlpha)) * pulse;
        projected.push({ sx, sy, scale, alpha, hueType: pt.hueType, size: pt.size });
      }

      // Neural data connections
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (pointer.active && !prefersReduced) {
          const pd = Math.hypot(a.sx - smoothPointer.x, a.sy - smoothPointer.y);
          if (pd < 185) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(smoothPointer.x, smoothPointer.y);
            ctx.strokeStyle = `rgba(${palette.cyan}, ${((1 - pd / 185) * 0.26).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < 135) {
            const linkAlpha =
              (1 - dist / 135) * palette.lineAlpha * Math.min(a.alpha, b.alpha) * 1.5;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(${palette.cyan}, ${linkAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Glowing starfield nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const rgb = palette[p.hueType];
        const r = Math.max(0.95, p.size * p.scale * 1.38);

        if (p.scale > 1.08) {
          const halo = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4);
          halo.addColorStop(0, `rgba(${rgb}, ${(p.alpha * 0.38).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 3D Geodesic Core shifts smoothly left/right according to active portfolio section & cursor
      const targetCoreFrac =
        width < 768
          ? 0.5
          : sectionCorePositions[sectionIdxRef.current % sectionCorePositions.length] ?? 0.78;
      const cursorShiftX = pointer.active ? (smoothPointer.x / width - 0.5) * 70 : 0;
      const cursorShiftY = pointer.active ? (smoothPointer.y / height - 0.5) * 45 : 0;
      const targetCoreX = width * targetCoreFrac + cursorShiftX;
      smoothCoreX += (targetCoreX - smoothCoreX) * 0.04;

      const scrollNorm = Math.min(1, window.scrollY / 2600);
      const centerX = smoothCoreX;
      const centerY = height * (0.48 - scrollNorm * 0.08) + cursorShiftY;
      const radius = Math.min(width, height) * (width < 768 ? 0.22 : 0.2);

      const rx = time * 0.55 + currentRot.x * 1.25 + scrollNorm * 1.2;
      const ry = time * 0.8 + currentRot.y * 1.45 + sectionIdxRef.current * 0.35;
      const rz = time * 0.25;

      const projVerts = icoVerts.map((v) => {
        const rotated = rotatePoint3D(
          { x: v.x * radius, y: v.y * radius, z: v.z * radius },
          rx,
          ry,
          rz
        );
        const d = fov / (fov + rotated.z + 240);
        return { x: centerX + rotated.x * d, y: centerY + rotated.y * d, z: rotated.z, d };
      });

      for (let i = 0; i < icoEdges.length; i++) {
        const [aIdx, bIdx] = icoEdges[i];
        const va = projVerts[aIdx];
        const vb = projVerts[bIdx];
        const avgZ = (va.z + vb.z) / 2;
        const depthFactor = Math.max(0.25, Math.min(1, 0.72 - avgZ / (radius * 2.2)));

        ctx.beginPath();
        ctx.moveTo(va.x, va.y);
        ctx.lineTo(vb.x, vb.y);
        ctx.strokeStyle = `rgba(${i % 2 === 0 ? palette.indigo : palette.cyan}, ${(
          palette.wireAlpha * depthFactor
        ).toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Orbital Light Trail
      const ringRadius = radius * 1.48;
      ctx.beginPath();
      let comet = null;
      for (let i = 0; i <= ringPoints; i++) {
        const angle = (i / ringPoints) * Math.PI * 2 + time * 0.7;
        const rp = rotatePoint3D(
          { x: Math.cos(angle) * ringRadius, y: 0, z: Math.sin(angle) * ringRadius },
          0.95 + currentRot.x * 0.65,
          currentRot.y * 0.65,
          0.35
        );
        const d = fov / (fov + rp.z + 240);
        const sx = centerX + rp.x * d;
        const sy = centerY + rp.y * d;
        if (i === 0) {
          ctx.moveTo(sx, sy);
          comet = { sx, sy, d };
        } else {
          ctx.lineTo(sx, sy);
        }
      }
      ctx.strokeStyle = `rgba(${palette.teal}, ${(palette.wireAlpha * 0.68).toFixed(3)})`;
      ctx.lineWidth = 1.05;
      ctx.stroke();

      if (comet) {
        const glow = ctx.createRadialGradient(
          comet.sx,
          comet.sy,
          0,
          comet.sx,
          comet.sy,
          13 * comet.d
        );
        glow.addColorStop(0, `rgba(${palette.cyan}, 0.8)`);
        glow.addColorStop(1, `rgba(${palette.cyan}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(comet.sx, comet.sy, 13 * comet.d, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(drawFrame);
    };

    animationFrameId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      motionQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
