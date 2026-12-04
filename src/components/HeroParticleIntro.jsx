import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function HeroParticleIntro({ introKey, introDone, onIntroComplete }) {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState('name'); // 'name' -> 'particles' -> 'revealed'

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 24 });
  const bgMoveX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgMoveY = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const leftTextX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rightTextX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);

  useEffect(() => {
    setPhase('name');
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    let animId = 0;
    let cancelled = false;

    const setupSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setupSize();

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = PROFILE.scenes.hero;

    const runParticles = (samplePoints) => {
      const w = canvas.width;
      const h = canvas.height;

      const particles = samplePoints.map((pt) => {
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.max(w, h) * (0.18 + Math.random() * 0.48);
        return {
          sx: w * 0.5 + Math.cos(angle) * spread,
          sy: h * 0.5 + Math.sin(angle) * spread,
          tx: pt.tx,
          ty: pt.ty,
          r: pt.r,
          g: pt.g,
          b: pt.b,
          size: Math.random() * 2 + 1,
          delay: Math.random() * 0.2,
        };
      });

      for (let i = 0; i < 420; i++) {
        particles.push({
          sx: Math.random() * w,
          sy: Math.random() * h,
          tx: Math.random() * w,
          ty: Math.random() * h,
          r: 245,
          g: 235,
          b: 220,
          size: Math.random() * 1.5 + 0.6,
          delay: Math.random() * 0.3,
          ambient: true,
        });
      }

      const startTime = performance.now();
      const duration = 1850;

      const tick = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const p = Math.min(elapsed / duration, 1);

        ctx.fillStyle = '#070709';
        ctx.fillRect(0, 0, w, h);

        if (p > 0.35) {
          const glow = ((p - 0.35) / 0.65) * 0.25;
          const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, Math.max(w, h) * 0.52);
          grad.addColorStop(0, `rgba(218, 165, 105, ${glow})`);
          grad.addColorStop(1, 'rgba(7, 7, 9, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        }

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const lp = Math.max(0, Math.min(1, (p - pt.delay) / (1 - pt.delay)));
          const ease = 1 - Math.pow(1 - lp, 4);
          const swirl = (1 - ease) * 26;
          const x = pt.sx + (pt.tx - pt.sx) * ease + Math.sin(lp * 5 + i) * swirl * 0.3;
          const y = pt.sy + (pt.ty - pt.sy) * ease + Math.cos(lp * 4 + i) * swirl * 0.3;
          const alpha = pt.ambient
            ? (1 - p) * 0.55
            : Math.min(1, lp * 1.5) * (p > 0.85 ? (1 - p) / 0.15 : 1);

          if (alpha <= 0.02) continue;
          ctx.fillStyle = `rgba(${pt.r}, ${pt.g}, ${pt.b}, ${alpha.toFixed(2)})`;
          ctx.fillRect(x, y, pt.size, pt.size);
        }

        if (p < 1) {
          animId = requestAnimationFrame(tick);
        } else {
          setPhase('revealed');
          onIntroComplete();
        }
      };

      animId = requestAnimationFrame(tick);
    };

    const timer = setTimeout(() => {
      if (cancelled) return;
      setPhase('particles');

      const w = canvas.width;
      const h = canvas.height;
      const off = document.createElement('canvas');
      const sw = 128;
      const sh = 96;
      off.width = sw;
      off.height = sh;
      const octx = off.getContext('2d');

      const pts = [];
      try {
        octx.drawImage(img, 0, 0, sw, sh);
        const data = octx.getImageData(0, 0, sw, sh).data;
        for (let y = 0; y < sh; y += 2) {
          for (let x = 0; x < sw; x += 2) {
            const idx = (y * sw + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            if (lum > 24) {
              pts.push({
                tx: (x / sw) * w,
                ty: (y / sh) * h,
                r: Math.min(255, r + 24),
                g: Math.min(255, g + 20),
                b: Math.min(255, b + 16),
              });
            }
          }
        }
      } catch {
        for (let i = 0; i < 1200; i++) {
          pts.push({ tx: Math.random() * w, ty: Math.random() * h, r: 245, g: 215, b: 175 });
        }
      }
      runParticles(pts);
    }, 550);

    window.addEventListener('resize', setupSize);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setupSize);
    };
  }, [introKey, onIntroComplete]);

  const handleMouseMove = (e) => {
    pointerX.set(e.clientX / window.innerWidth - 0.5);
    pointerY.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#090807] flex items-center justify-center"
    >
      {/* Intro Particle Overlay */}
      {phase !== 'revealed' && (
        <div className="fixed inset-0 z-50 bg-[#070709] flex items-center">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

          <motion.div
            initial={{ x: '8vw', y: 0, scale: 1, opacity: 1 }}
            animate={
              phase === 'particles'
                ? { x: '3vw', y: '-43vh', scale: 0.42, opacity: 0.9 }
                : { x: '8vw', y: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 origin-left px-4"
          >
            <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white intro-name-glow">
              {PROFILE.name}
            </h1>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              setPhase('revealed');
              onIntroComplete();
            }}
            className="fixed bottom-7 right-7 z-20 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs text-zinc-200 hover:text-white hover:border-amber-300/50 transition cursor-pointer"
          >
            Skip Intro →
          </button>
        </div>
      )}

      {/* 1. Image arrives FIRST at full clarity */}
      <motion.div
        style={{ x: bgMoveX, y: bgMoveY, scale: 1.03, willChange: 'transform' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src={PROFILE.scenes.hero}
          alt="Shivang Namdeo seated in warm studio"
          className="w-full h-full object-cover object-[50%_38%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />
      </motion.div>

      {/* 2. Split-flanked "Web" / "Developer" animates cleanly around Shivang after image arrives */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-none select-none">
        <motion.div
          style={{ x: leftTextX }}
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: introDone ? 1 : 0, x: introDone ? 0 : -70 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="sm:self-start sm:mt-[-8vh]"
        >
          <span className="block font-mono-code text-[11px] tracking-[0.3em] uppercase text-amber-200/90 text-photo-crisp mb-1">
            Frontend &amp;
          </span>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.2rem] font-semibold tracking-tight leading-none text-white/95 hero-glow-text">
            {PROFILE.roleLine1}
          </h2>
        </motion.div>

        <motion.div
          style={{ x: rightTextX }}
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: introDone ? 1 : 0, x: introDone ? 0 : 70 }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="sm:self-end sm:mb-[-10vh] text-right"
        >
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.2rem] font-semibold tracking-tight leading-none text-amber-100/95 hero-glow-text">
            {PROFILE.roleLine2}
          </h2>
          <span className="block font-mono-code text-[11px] tracking-[0.26em] uppercase text-white/80 text-photo-crisp mt-2">
            Bhopal · India
          </span>
        </motion.div>
      </div>

      {/* Bottom cue bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.7, delay: 0.65 }}
        className="absolute bottom-7 inset-x-0 z-20 max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between text-xs font-mono-code text-white/85 text-photo-crisp"
      >
        <a href="#intro" className="hover:text-amber-200 transition-colors inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
          (SCROLL)
        </a>
        <span className="hidden md:inline font-light">
          {PROFILE.tagline}
        </span>
        <a href="#projects" className="hover:text-amber-200 transition-colors">
          PROJECTS →
        </a>
      </motion.div>
    </section>
  );
}
