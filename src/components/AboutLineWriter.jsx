import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { INTRO_LINES, PROFILE } from '../data/portfolioData';

export default function AboutLineWriter() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  // Stage: 'idle' -> 'covering' (portrait fills screen) -> 'settled' (recedes & heading + all lines animate in)
  const [stage, setStage] = useState('idle');
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setStage('covering');
    const t = setTimeout(() => {
      setStage('settled');
    }, 620);
    return () => clearTimeout(t);
  }, [inView, runId]);

  const handleReplay = () => {
    setStage('covering');
    setRunId((n) => n + 1);
  };

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative min-h-screen py-28 sm:py-36 px-6 sm:px-12 overflow-hidden flex items-center border-t border-white/15"
    >
      {/* 6th Uploaded Image clearly visible in the background */}
      <motion.div
        style={{ y: bgY, scale: 1.07, willChange: 'transform' }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={PROFILE.scenes.intro}
          alt="Studio desk backdrop for introduction"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
      </motion.div>

      {/* Beat 1: Portrait sweeps forward to cover the whole section, then gracefully recedes back */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={
          stage === 'covering'
            ? { opacity: 0.96, scale: 1.02, x: '0%' }
            : stage === 'settled'
            ? { opacity: 0, scale: 0.84, x: '26%' }
            : { opacity: 0, scale: 1.08 }
        }
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        <img
          src={PROFILE.photos.blazer}
          alt="Shivang Namdeo portrait transition"
          className="w-full h-full object-cover object-[50%_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
      </motion.div>

      {/* Beat 2: Left-aligned "Introduce Myself" + unified simultaneous 5-line animation */}
      <div className="relative z-10 max-w-5xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b border-white/25">
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            animate={
              stage === 'settled'
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -48 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200 text-photo-crisp">
              01 · Introduction
            </span>
            <h2 className="mt-2 font-heading text-4xl sm:text-6xl font-light tracking-tight text-white text-photo-crisp">
              Introduce Myself
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm px-4 py-1.5 text-xs font-mono-code text-white/90 hover:border-amber-200 hover:text-amber-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay
          </button>
        </div>

        {/* Whole 5-line introduction animates smoothly together in one fluid sweep */}
        <div className="space-y-4 text-photo-crisp">
          {INTRO_LINES.map((line, index) => (
            <motion.p
              key={`${runId}-${index}`}
              initial={{ opacity: 0, x: -32, y: 18 }}
              animate={
                stage === 'settled'
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -32, y: 18 }
              }
              transition={{
                duration: 0.65,
                delay: stage === 'settled' ? 0.08 + index * 0.08 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-lg sm:text-2xl md:text-[1.58rem] font-light leading-relaxed text-[#faf8f4] tracking-wide"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
