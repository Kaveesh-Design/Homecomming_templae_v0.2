import React, { useEffect, useRef } from 'react';

/**
 * Lightweight HTML5 Canvas floating velvet rose petals & golden dust particles.
 * Scales particle count for mobile devices to stay silky smooth.
 */
export default function AmbientPetals({
  theme = 'light',
  density = 'normal',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const petalCount = isMobile
      ? density === 'rich' ? 14 : 9
      : density === 'rich' ? 28 : 16;

    const dustCount = isMobile
      ? density === 'rich' ? 22 : 14
      : density === 'rich' ? 48 : 28;

    const petalPalette =
      theme === 'dark'
        ? ['#a81e3b', '#7b1128', '#c83956', '#f2e8dc']
        : ['#941a35', '#6e0f24', '#c95c71', '#b82846'];

    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 8,
      speedY: 0.35 + Math.random() * 0.6,
      speedX: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayAmp: 0.4 + Math.random() * 0.9,
      swayFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      opacity: theme === 'dark' ? 0.35 + Math.random() * 0.38 : 0.22 + Math.random() * 0.28,
      color: petalPalette[Math.floor(Math.random() * petalPalette.length)],
    }));

    const dusts = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: -0.12 - Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.2,
      alpha: 0.25 + Math.random() * 0.55,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.015 + Math.random() * 0.025,
    }));

    let frame = 0;

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;

      const grad = ctx.createRadialGradient(-p.size * 0.25, -p.size * 0.3, 1, 0, 0, p.size);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, theme === 'dark' ? '#3a0612' : '#580b1d');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, p.size);
      ctx.bezierCurveTo(-p.size * 1.05, p.size * 0.45, -p.size * 0.95, -p.size * 0.72, -p.size * 0.14, -p.size * 0.92);
      ctx.quadraticCurveTo(0, -p.size * 0.65, p.size * 0.14, -p.size * 0.92);
      ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.72, p.size * 1.05, p.size * 0.45, 0, p.size);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Golden dust particles
      for (let i = 0; i < dusts.length; i += 1) {
        const d = dusts[i];
        d.x += d.vx;
        d.y += d.vy;
        d.pulse += d.pulseSpeed;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;

        const twinkle = 0.55 + Math.sin(d.pulse) * 0.45;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = theme === 'dark'
          ? `rgba(243, 214, 130, ${d.alpha * twinkle})`
          : `rgba(202, 158, 52, ${d.alpha * twinkle * 0.75})`;
        ctx.fill();
      }

      // Rose petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
        p.angle += p.spin;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        drawPetal(p);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
}
