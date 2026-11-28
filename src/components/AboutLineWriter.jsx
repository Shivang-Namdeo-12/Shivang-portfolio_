import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { INTRO_LINES, PROFILE } from '../data/portfolioData';

const INTRO_TITLE_WORDS = ['Introduce', 'Myself'];

export default function AboutLineWriter() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const [typedChars, setTypedChars] = useState(() => INTRO_LINES.map(() => 0));
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [runId, setRunId] = useState(0);

  // Mathematically guaranteed smooth 60fps writing of all 5 lines within ~1.9 seconds
  useEffect(() => {
    if (!inView) return;

    let rafId = 0;
    const totalDurationMs = 1900;
    const perLineMs = totalDurationMs / INTRO_LINES.length;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const lineIdx = Math.min(
        INTRO_LINES.length,
        Math.floor(elapsed / perLineMs)
      );

      setActiveLineIdx(lineIdx);
      setTypedChars(
        INTRO_LINES.map((line, idx) => {
          const lineStart = idx * perLineMs;
          const progress = Math.max(0, Math.min(1, (elapsed - lineStart) / perLineMs));
          return Math.round(progress * line.length);
        })
      );

      if (elapsed < totalDurationMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        setActiveLineIdx(INTRO_LINES.length);
        setTypedChars(INTRO_LINES.map((l) => l.length));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, runId]);

  const handleReplay = () => {
    setTypedChars(INTRO_LINES.map(() => 0));
    setActiveLineIdx(0);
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
        style={{ y: bgY, scale: 1.07 }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={PROFILE.scenes.intro}
          alt="Studio desk backdrop for introduction"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
      </motion.div>

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        {/* Animated Heading matching Projects entrance */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b border-white/25">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45 }}
              className="block font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200 text-photo-crisp"
            >
              01 · Introduction
            </motion.span>
            <h2 className="mt-2 font-heading text-4xl sm:text-6xl font-light tracking-tight text-white text-photo-crisp flex flex-wrap gap-x-4 overflow-hidden">
              {INTRO_TITLE_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 44 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 44 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm px-4 py-1.5 text-xs font-mono-code text-white/90 hover:border-amber-200 hover:text-amber-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay
          </button>
        </div>

        {/* Simple, flowing 5-line text writing smoothly within ~2 seconds */}
        <div className="space-y-5 text-photo-crisp">
          {INTRO_LINES.map((line, index) => {
            const charsShown = typedChars[index] ?? 0;
            const isWriting = activeLineIdx === index;
            const isStarted = charsShown > 0 || isWriting;

            return (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 26 }}
                animate={
                  inView
                    ? { opacity: isStarted ? 1 : 0.18, y: 0 }
                    : { opacity: 0, y: 26 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-lg sm:text-2xl md:text-[1.6rem] font-light leading-relaxed text-[#faf8f4] tracking-wide"
              >
                {line.slice(0, charsShown)}
                {isWriting && (
                  <span className="inline-block w-[2px] h-6 ml-1 align-middle bg-amber-200 animate-caret" />
                )}
              </motion.p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
