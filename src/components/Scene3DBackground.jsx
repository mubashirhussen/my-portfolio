import React, { useEffect, useRef } from 'react';

/**
 * High-Graphics Interactive 3D WebGL-style HTML5 Canvas Backdrop.
 * Renders a dual-layer 3D Geodesic Core (outer Icosahedron + inner Octahedron),
 * counter-rotating 3D gyroscope orbital rings with glowing comets,
 * and a depth-sorted 3D neural starfield reacting to cursor & scroll.
 */
export default function Scene3DBackground({ darkMode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    // Pointer & Scroll 3D camera state
    const targetRot = { x: 0.25, y: 0.4 };
    const currentRot = { x: 0.25, y: 0.4 };
    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      targetRot.y = nx * 0.75;
      targetRot.x = -ny * 0.52;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-32, Math.min(32, delta * 0.4));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Outer 3D Icosahedron vertices & edges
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

    // Inner 3D Octahedron Core vertices & edges
    const octVerts = [
      { x: 1, y: 0, z: 0 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: 1, z: 0 },
      { x: 0, y: -1, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: -1 },
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    // Dense 3D Particle Starfield Constellation
    const particleCount = width < 768 ? 70 : 125;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1100,
      z: Math.random() * 1300 + 80,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      vz: -(Math.random() * 0.85 + 0.3),
      size: Math.random() * 2.3 + 0.9,
      hueType: Math.random() > 0.5 ? 'indigo' : Math.random() > 0.5 ? 'teal' : 'cyan',
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const ringPoints = 64;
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

    const drawRing3D = (cx, cy, r, tiltX, tiltY, tiltZ, spinOffset, colorRgb, alphaBase) => {
      ctx.beginPath();
      let cometHead = null;
      for (let i = 0; i <= ringPoints; i++) {
        const angle = (i / ringPoints) * Math.PI * 2 + spinOffset;
        const rp = rotatePoint3D(
          { x: Math.cos(angle) * r, y: 0, z: Math.sin(angle) * r },
          tiltX,
          tiltY,
          tiltZ
        );
        const d = fov / (fov + rp.z + 240);
        const sx = cx + rp.x * d;
        const sy = cy + rp.y * d;
        if (i === 0) {
          ctx.moveTo(sx, sy);
          cometHead = { sx, sy, d };
        } else {
          ctx.lineTo(sx, sy);
        }
      }
      ctx.strokeStyle = `rgba(${colorRgb}, ${alphaBase})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      if (cometHead) {
        const glow = ctx.createRadialGradient(
          cometHead.sx,
          cometHead.sy,
          0,
          cometHead.sx,
          cometHead.sy,
          14 * cometHead.d
        );
        glow.addColorStop(0, `rgba(${colorRgb}, 0.85)`);
        glow.addColorStop(1, `rgba(${colorRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cometHead.sx, cometHead.sy, 14 * cometHead.d, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, 0.9)`;
        ctx.beginPath();
        ctx.arc(cometHead.sx, cometHead.sy, 2.4 * cometHead.d, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      time += 0.01;
      scrollBoost *= 0.92;

      currentRot.x += (targetRot.x - currentRot.x) * 0.055;
      currentRot.y += (targetRot.y - currentRot.y) * 0.055;

      ctx.clearRect(0, 0, width, height);

      const palette = darkMode
        ? {
            indigo: '99, 102, 241',
            teal: '20, 184, 166',
            cyan: '6, 182, 212',
            wireAlpha: 0.28,
            nodeAlpha: 0.85,
            lineAlpha: 0.18,
          }
        : {
            indigo: '79, 70, 229',
            teal: '13, 148, 136',
            cyan: '8, 145, 178',
            wireAlpha: 0.16,
            nodeAlpha: 0.55,
            lineAlpha: 0.1,
          };

      // 1. Update & project 3D neural constellation particles
      const projected = [];
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.z += pt.vz - scrollBoost * 0.9;

        if (pt.z < 50) {
          pt.z = 1360;
          pt.x = (Math.random() - 0.5) * 1800;
          pt.y = (Math.random() - 0.5) * 1100;
        } else if (pt.z > 1380) {
          pt.z = 60;
        }

        const camRotated = rotatePoint3D(
          { x: pt.x, y: pt.y, z: pt.z - 550 },
          currentRot.x * 0.28,
          currentRot.y * 0.28,
          0
        );
        const depth = camRotated.z + 650;
        if (depth <= 20) continue;

        const scale = fov / depth;
        const sx = width / 2 + camRotated.x * scale;
        const sy = height / 2 + camRotated.y * scale;

        if (sx < -100 || sx > width + 100 || sy < -100 || sy > height + 100) continue;

        const pulse = 0.8 + 0.2 * Math.sin(time * 2.5 + pt.pulseOffset);
        const alpha =
          Math.max(0.1, Math.min(0.92, (1 - depth / 1450) * palette.nodeAlpha)) * pulse;
        projected.push({
          sx,
          sy,
          scale,
          alpha,
          depth,
          hueType: pt.hueType,
          size: pt.size,
        });
      }

      // Draw synaptic neural connections + cursor interactive constellation web
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];

        if (pointer.active) {
          const pd = Math.hypot(a.sx - pointer.x, a.sy - pointer.y);
          if (pd < 165) {
            const pAlpha = (1 - pd / 165) * 0.26;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${palette.cyan}, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < 145) {
            const linkAlpha =
              (1 - dist / 145) * palette.lineAlpha * Math.min(a.alpha, b.alpha) * 1.7;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(${palette.cyan}, ${linkAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw particles with glowing halos on foreground stars
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const rgb = palette[p.hueType];
        const r = Math.max(1, p.size * p.scale * 1.45);

        if (p.scale > 1.05) {
          const halo = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4.5);
          halo.addColorStop(0, `rgba(${rgb}, ${(p.alpha * 0.45).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Draw Dual-Layer 3D Geodesic Polyhedron + Gyroscope Orbital Rings
      const scrollNorm = Math.min(1, window.scrollY / 2600);
      const centerX = width * (width < 768 ? 0.5 : 0.77);
      const centerY = height * (0.48 - scrollNorm * 0.14);
      const radius = Math.min(width, height) * (width < 768 ? 0.25 : 0.23);

      // Ambient volumetric aura behind 3D core
      const coreGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.5);
      coreGlow.addColorStop(0, `rgba(${palette.indigo}, ${darkMode ? '0.09' : '0.05'})`);
      coreGlow.addColorStop(0.5, `rgba(${palette.teal}, ${darkMode ? '0.05' : '0.03'})`);
      coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      const rx = time * 0.65 + currentRot.x * 1.45 + scrollNorm * 1.3;
      const ry = time * 0.95 + currentRot.y * 1.65;
      const rz = time * 0.35;

      // Outer Icosahedron
      const projVerts = icoVerts.map((v) => {
        const rotated = rotatePoint3D(
          { x: v.x * radius, y: v.y * radius, z: v.z * radius },
          rx,
          ry,
          rz
        );
        const d = fov / (fov + rotated.z + 240);
        return {
          x: centerX + rotated.x * d,
          y: centerY + rotated.y * d,
          z: rotated.z,
          d,
        };
      });

      for (let i = 0; i < icoEdges.length; i++) {
        const [aIdx, bIdx] = icoEdges[i];
        const va = projVerts[aIdx];
        const vb = projVerts[bIdx];
        const avgZ = (va.z + vb.z) / 2;
        const depthFactor = Math.max(0.25, Math.min(1, 0.75 - avgZ / (radius * 2.2)));

        ctx.beginPath();
        ctx.moveTo(va.x, va.y);
        ctx.lineTo(vb.x, vb.y);
        ctx.strokeStyle = `rgba(${i % 2 === 0 ? palette.indigo : palette.teal}, ${(
          palette.wireAlpha * depthFactor
        ).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      for (let i = 0; i < projVerts.length; i++) {
        const v = projVerts[i];
        const depthFactor = Math.max(0.3, Math.min(1, 0.85 - v.z / (radius * 2)));
        ctx.beginPath();
        ctx.arc(v.x, v.y, 2.8 * v.d, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.cyan}, ${(0.55 * depthFactor).toFixed(3)})`;
        ctx.fill();
      }

      // Inner Counter-Rotating Octahedron Core
      const innerR = radius * 0.54;
      const projOct = octVerts.map((v) => {
        const rotated = rotatePoint3D(
          { x: v.x * innerR, y: v.y * innerR, z: v.z * innerR },
          -rx * 1.25,
          -ry * 1.15,
          rz * 1.4
        );
        const d = fov / (fov + rotated.z + 240);
        return { x: centerX + rotated.x * d, y: centerY + rotated.y * d, z: rotated.z, d };
      });

      for (let i = 0; i < octEdges.length; i++) {
        const [aIdx, bIdx] = octEdges[i];
        const va = projOct[aIdx];
        const vb = projOct[bIdx];
        ctx.beginPath();
        ctx.moveTo(va.x, va.y);
        ctx.lineTo(vb.x, vb.y);
        ctx.strokeStyle = `rgba(${palette.cyan}, ${(palette.wireAlpha * 0.9).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Dual Counter-Rotating 3D Gyroscope Rings with Glowing Comets
      drawRing3D(
        centerX,
        centerY,
        radius * 1.45,
        0.95 + currentRot.x * 0.65,
        currentRot.y * 0.65,
        0.38,
        time * 0.85,
        palette.teal,
        (palette.wireAlpha * 0.72).toFixed(3)
      );

      drawRing3D(
        centerX,
        centerY,
        radius * 1.72,
        -0.75 + currentRot.x * 0.45,
        0.5 + currentRot.y * 0.55,
        -0.42,
        -time * 0.65 + 2.1,
        palette.indigo,
        (palette.wireAlpha * 0.58).toFixed(3)
      );

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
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
