import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { PROFILE, SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillSymbol } from './SkillIcons';

const SKILLS_LETTERS = ['S', 'K', 'I', 'L', 'L', 'S'];

function SquareSkillTile({ skill, index, inView, activeSkill, onHover }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, px: 50, py: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 26,
      ry: nx * 26,
      tx: nx * 12,
      ty: ny * 12,
      px: (nx + 0.5) * 100,
      py: (ny + 0.5) * 100,
      active: true,
    });
    onHover(skill);
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, px: 50, py: 50, active: false });
  };

  const isSelected = activeSkill?.name === skill.name;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 130, y: 95, scale: 0.55 }}
      animate={
        inView
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: 130, y: 95, scale: 0.55 }
      }
      transition={{
        duration: 0.65,
        delay: inView ? 0.16 + Math.min(index * 0.045, 0.7) : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor-expand="true"
        style={{
          transform: tilt.active
            ? `perspective(650px) translate3d(${tilt.tx}px, ${tilt.ty - 6}px, 18px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.06)`
            : 'perspective(650px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)',
          transition: tilt.active
            ? 'transform 95ms ease-out, box-shadow 180ms ease'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
          boxShadow: tilt.active
            ? `0 18px 40px -10px rgba(0,0,0,0.75), 0 0 24px -4px ${skill.color}55`
            : '0 6px 20px -8px rgba(0,0,0,0.45)',
        }}
        className={`relative aspect-square rounded-2xl border bg-black/25 backdrop-blur-sm flex flex-col items-center justify-center p-3 select-none cursor-pointer overflow-hidden ${
          isSelected ? 'border-white/50' : 'border-white/20'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(120px circle at ${tilt.px}% ${tilt.py}%, ${skill.color}38, transparent 70%)`,
          }}
        />

        <motion.div
          animate={tilt.active ? { scale: 1.18, y: -3 } : { scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className="relative z-10 w-10 h-10 rounded-xl border border-white/20 bg-black/35 flex items-center justify-center"
        >
          <SkillSymbol iconKey={skill.iconKey} color={skill.color} className="w-6 h-6" />
        </motion.div>

        <span className="relative z-10 mt-2.5 text-[11px] sm:text-xs font-heading font-light text-white text-center leading-tight text-photo-crisp">
          {skill.short}
        </span>

        <span
          className="relative z-10 mt-1 w-5 h-[2px] rounded-full transition-all duration-300"
          style={{
            width: tilt.active ? '70%' : '20%',
            backgroundColor: skill.color,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsShowcase() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.18 });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSkill, setActiveSkill] = useState(SKILLS[0]);
  const [orbitPaused, setOrbitPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const filtered =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === selectedCategory);

  const orbitSkills = SKILLS.slice(0, 8);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen py-28 sm:py-36 px-6 sm:px-12 border-t border-white/15 overflow-hidden flex flex-col justify-center"
    >
      {/* 2nd Uploaded Image clearly visible in the background */}
      <motion.div style={{ y: bgY, scale: 1.06, willChange: 'transform' }} className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.scenes.skills}
          alt="Warm blurred architectural backdrop for skills"
          className="w-full h-full object-cover object-center opacity-100 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/35" />
      </motion.div>

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-12 border-b border-white/25">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45 }}
              className="block font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200 text-photo-crisp"
            >
              02 · Toolkit
            </motion.span>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-semibold tracking-[0.12em] text-white text-photo-crisp flex overflow-hidden">
              {SKILLS_LETTERS.map((char, i) => (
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

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.55, delay: inView ? 0.2 : 0 }}
            className="flex flex-wrap gap-2"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-light transition cursor-pointer ${
                    active
                      ? 'text-zinc-950 font-medium'
                      : 'text-white/90 hover:text-white bg-black/25 border border-white/25 backdrop-blur-sm'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillTabPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-amber-200"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Rotating Skill Circle flies in from off-screen left every time you scroll here */}
          <motion.div
            initial={{ opacity: 0, x: -160, scale: 0.65, rotate: -40 }}
            animate={
              inView
                ? { opacity: 1, x: 0, scale: 1, rotate: 0 }
                : { opacity: 0, x: -160, scale: 0.65, rotate: -40 }
            }
            transition={{ duration: 0.85, delay: inView ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              onMouseEnter={() => setOrbitPaused(true)}
              onMouseLeave={() => setOrbitPaused(false)}
              className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] flex items-center justify-center"
            >
              <div className="absolute inset-4 rounded-full border border-white/25" />
              <div className="absolute inset-14 rounded-full border border-dashed border-amber-200/35" />

              <div className="relative z-20 w-40 h-40 rounded-full border border-white/25 bg-black/35 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                <div className="mb-1.5">
                  <SkillSymbol
                    iconKey={activeSkill?.iconKey || 'javascript'}
                    color={activeSkill?.color || '#fbbf24'}
                    className="w-7 h-7"
                  />
                </div>
                <div className="font-heading text-sm font-medium text-white leading-tight text-photo-crisp">
                  {activeSkill?.name}
                </div>
                <div className="mt-1 text-[10px] font-light text-zinc-200 leading-snug">
                  {activeSkill?.detail}
                </div>
              </div>

              <motion.div
                animate={{ rotate: orbitPaused ? undefined : 360 }}
                transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                className="absolute inset-0"
              >
                {orbitSkills.map((skill, idx) => {
                  const angle = (idx / orbitSkills.length) * Math.PI * 2;
                  const radius = 140;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = activeSkill?.name === skill.name;

                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(skill)}
                      style={{
                        left: `calc(50% + ${x}px - 23px)`,
                        top: `calc(50% + ${y}px - 23px)`,
                      }}
                      animate={{ rotate: orbitPaused ? undefined : -360 }}
                      transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                      whileHover={{ scale: 1.2 }}
                      className={`absolute w-11 h-11 rounded-xl border backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-black/60 border-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.45)]'
                          : 'bg-black/35 border-white/25 hover:border-white/60'
                      }`}
                      title={skill.name}
                    >
                      <SkillSymbol
                        iconKey={skill.iconKey}
                        color={skill.color}
                        className="w-5 h-5"
                      />
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Square Tiles fly in from off-screen right/below every time you scroll here */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3.5 sm:gap-4">
              {filtered.map((skill, idx) => (
                <SquareSkillTile
                  key={skill.name}
                  skill={skill}
                  index={idx}
                  inView={inView}
                  activeSkill={activeSkill}
                  onHover={(s) => setActiveSkill(s)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
