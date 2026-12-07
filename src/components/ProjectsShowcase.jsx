import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const HEADING_LETTERS = ['P', 'R', 'O', 'J', 'E', 'C', 'T', 'S'];

export default function ProjectsShowcase() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.16 });

  const [hoveredId, setHoveredId] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen py-28 sm:py-36 px-6 sm:px-12 border-t border-white/15 overflow-hidden flex flex-col justify-center"
    >
      {/* 3rd Uploaded Image vividly visible behind Projects */}
      <motion.div style={{ y: bgY, scale: 1.07, willChange: 'transform' }} className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.scenes.projects}
          alt="Moody workspace backdrop behind projects"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/45" />
      </motion.div>

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-6 mb-12 border-b border-white/25">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45 }}
              className="block font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200 text-photo-crisp"
            >
              03 · Selected Work
            </motion.span>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-semibold tracking-[0.12em] text-white text-photo-crisp flex overflow-hidden">
              {HEADING_LETTERS.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 42 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
                  transition={{
                    duration: 0.55,
                    delay: inView ? i * 0.06 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-mono-code text-white/80 text-photo-crisp">
              Scroll or click any project
            </span>
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll projects left"
              className="w-10 h-10 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-200 hover:text-zinc-950 hover:border-amber-200 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll projects right"
              className="w-10 h-10 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-200 hover:text-zinc-950 hover:border-amber-200 transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sequential Pop-Up Card Track re-animates on every scroll visit */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-6 pt-4 snap-x snap-mandatory perspective-1200"
        >
          {PROJECTS.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            const otherHovered = hoveredId !== null && !isHovered;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 110, scale: 0.9 }}
                animate={
                  inView
                    ? {
                        opacity: otherHovered ? 0.8 : 1,
                        y: isHovered ? -14 : 0,
                        scale: isHovered ? 1.035 : otherHovered ? 0.98 : 1,
                      }
                    : { opacity: 0, y: 110, scale: 0.9 }
                }
                transition={{
                  duration: isHovered || otherHovered ? 0.35 : 0.72,
                  delay: !inView || isHovered || otherHovered ? 0 : 0.2 + idx * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setActiveProject(project)}
                data-cursor-expand="true"
                style={{
                  boxShadow: isHovered
                    ? `0 28px 70px -15px rgba(0,0,0,0.85), 0 0 36px -6px ${project.accent}45`
                    : '0 16px 40px -16px rgba(0,0,0,0.65)',
                }}
                className={`snap-start shrink-0 w-[86vw] sm:w-[420px] lg:w-[400px] rounded-3xl border backdrop-blur-md p-5 sm:p-6 cursor-pointer transition-colors duration-300 flex flex-col justify-between ${
                  isHovered
                    ? 'bg-black/45 border-white/45'
                    : 'bg-black/25 border-white/20'
                }`}
              >
                <div>
                  <div className="relative h-44 rounded-2xl overflow-hidden border border-white/20 mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700"
                      style={{ transform: isHovered ? 'scale(1.07)' : 'scale(1)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
                    <div className="absolute top-3 left-3 font-mono-code text-[11px] text-white/90 bg-black/40 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-white/15">
                      /{project.number} · {project.year}
                    </div>
                    <span
                      className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-mono-code border bg-black/55 backdrop-blur-sm"
                      style={{
                        borderColor: `${project.accent}70`,
                        color: project.accent,
                      }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-3xl font-light tracking-tight text-white text-photo-crisp">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono-code text-amber-200/90">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm font-light text-white/90 leading-relaxed text-photo-crisp">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/20">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-light bg-white/10 border border-white/15 text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span className="text-white/75">{project.role}</span>
                    <span
                      className="inline-flex items-center gap-1 font-medium transition-transform duration-300"
                      style={{
                        color: project.accent,
                        transform: isHovered ? 'translateX(4px)' : 'translateX(0px)',
                      }}
                    >
                      View Details <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal with Matching Website Studio Background */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl border border-white/25 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="absolute inset-0 pointer-events-none">
                <img
                  src={PROFILE.scenes.projects}
                  alt="Warm studio backdrop"
                  className="w-full h-full object-cover opacity-90 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a130c]/60 via-[#120d08]/65 to-[#0d0906]/80 backdrop-blur-sm" />
              </div>

              <div className="relative z-10 p-6 sm:p-8 text-photo-crisp">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/30 bg-black/30 flex items-center justify-center text-white hover:bg-amber-200 hover:text-zinc-950 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative h-44 rounded-2xl overflow-hidden border border-white/25 mb-5">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span
                    className="absolute bottom-3 left-3 font-mono-code text-[11px] px-3 py-1 rounded-full border bg-black/50 backdrop-blur-sm"
                    style={{
                      borderColor: `${activeProject.accent}70`,
                      color: activeProject.accent,
                    }}
                  >
                    {activeProject.badge}
                  </span>
                </div>

                <h3 className="font-heading text-3xl font-light text-white">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-amber-200/90 mt-1">{activeProject.subtitle}</p>

                <div className="grid grid-cols-3 gap-3 my-6">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/20 bg-black/25 backdrop-blur-sm p-3"
                    >
                      <div className="text-[11px] font-mono-code text-white/70">
                        {m.label}
                      </div>
                      <div className="text-sm font-medium text-white mt-1">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-amber-200">
                    <Layers className="w-3.5 h-3.5" />
                    Key Contributions
                  </div>
                  {activeProject.highlights.map((bullet, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm font-light text-white/95 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-1"
                        style={{ color: activeProject.accent }}
                      />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/20 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20 text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
