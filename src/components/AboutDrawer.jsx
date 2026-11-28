import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  HONORS_AND_VOLUNTEERING,
  PROFILE,
} from '../data/portfolioData';

export default function AboutDrawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
        >
          {/* Left architectural watermark like Video 2 */}
          <div className="hidden lg:flex flex-1 flex-col justify-center px-12 pointer-events-none select-none">
            <div className="font-display text-[7vw] font-bold tracking-tight text-white/20 leading-none">
              SHIVANG
            </div>
            <div className="font-display text-[7vw] font-bold tracking-tight text-white/20 leading-none">
              NAMDEO
            </div>
          </div>

          {/* Right Slide-Over Panel with 5th Uploaded Image as Full Animated Background */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full lg:w-[56vw] xl:w-[50vw] h-full overflow-y-auto shadow-2xl border-l border-white/20 bg-[#090807]"
          >
            {/* 5th Uploaded Image as full sticky background (no plain white page) */}
            <div className="fixed lg:absolute inset-0 pointer-events-none">
              <img
                src={PROFILE.scenes.about}
                alt="About section studio background"
                className="w-full h-full object-cover object-center opacity-95 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/65" />
            </div>

            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 px-6 sm:px-10 py-5 flex items-center justify-between border-b border-white/20 bg-black/25 backdrop-blur-md">
              <div className="font-display text-2xl font-semibold tracking-tight text-white">
                {PROFILE.initials}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/30 px-4 py-1.5 text-xs font-mono-code uppercase tracking-wider text-white hover:bg-amber-200 hover:text-zinc-950 hover:border-amber-200 transition cursor-pointer"
              >
                Close <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Pure, animated light text format directly over the 5th image */}
            <div className="relative z-10 px-6 sm:px-10 py-10 space-y-8 text-photo-crisp font-light">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="flex items-center gap-5"
              >
                <img
                  src={PROFILE.photos.studio}
                  alt="Shivang Namdeo portrait"
                  className="w-20 h-24 rounded-xl object-cover object-[50%_20%] border border-white/30 shadow-lg shrink-0"
                />
                <div>
                  <div className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-amber-200">
                    About Me
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-light text-white mt-1">
                    {PROFILE.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 mt-0.5">
                    {PROFILE.location} · {PROFILE.email}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="space-y-4 text-base sm:text-lg leading-relaxed text-[#faf8f4]"
              >
                <p>
                  I am a Computer Science undergraduate at Lakshmi Narain College of Technology &amp; Excellence (RGPV), Bhopal, building responsive and interactive frontend applications with HTML, CSS, JavaScript, and modern REST APIs.
                </p>
                <p>
                  I was selected among the Top 10 finalist teams at the NASA Space Apps Challenge (Jabalpur Edition, 2025) for AstroVision, and built SmartChef for IIIT Delhi&apos;s Foodoscope &quot;Fork It&quot; Challenge using RecipeDB and FlavorDB datasets.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="pt-5 border-t border-white/20 space-y-3"
              >
                <div className="font-mono-code text-xs uppercase tracking-[0.25em] text-amber-200">
                  Academic Background
                </div>
                {EDUCATION.map((edu) => (
                  <p key={edu.degree} className="text-sm sm:text-base text-white/95">
                    <span className="font-normal text-white">{edu.degree}</span> — {edu.institution}{' '}
                    <span className="font-mono-code text-xs text-amber-200">
                      ({edu.period} · {edu.score})
                    </span>
                  </p>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42 }}
                className="pt-5 border-t border-white/20 space-y-3"
              >
                <div className="font-mono-code text-xs uppercase tracking-[0.25em] text-amber-200">
                  Certifications &amp; Extracurriculars
                </div>
                {CERTIFICATIONS.map((c) => (
                  <p key={c.title} className="text-sm sm:text-base text-white/95">
                    <span className="font-normal text-white">{c.title}</span> — {c.issuer} ({c.date})
                  </p>
                ))}
                {HONORS_AND_VOLUNTEERING.map((h) => (
                  <p key={h.title} className="text-sm sm:text-base text-white/95">
                    <span className="font-normal text-white">{h.title}</span> — {h.detail}
                  </p>
                ))}
              </motion.div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
