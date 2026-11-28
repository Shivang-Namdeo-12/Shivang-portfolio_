import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  HONORS_AND_VOLUNTEERING,
  PROFILE,
} from '../data/portfolioData';

export default function JourneySection({ onOpenAbout }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-28 sm:py-36 px-6 sm:px-12 border-t border-white/15 overflow-hidden"
    >
      {/* 5th Uploaded Image vividly visible in the background */}
      <motion.div style={{ y: bgY, scale: 1.07 }} className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.scenes.about}
          alt="Bookshelf and vintage camera background for About section"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/45" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto text-photo-crisp">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b border-white/25"
        >
          <div>
            <span className="font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200">
              04 · Complete Story
            </span>
            <h2 className="mt-2 font-heading text-4xl sm:text-6xl font-light tracking-tight text-white">
              About Me
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/25 backdrop-blur-sm px-4 py-2 text-xs font-mono-code text-white hover:border-amber-200 hover:text-amber-200 transition cursor-pointer"
          >
            Slide About Panel <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

        {/* Clean, simple animated pure-text format over the background image */}
        <div className="space-y-10 font-light">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="space-y-3 text-lg sm:text-xl leading-relaxed text-[#faf8f4]"
          >
            <p>
              I am <span className="text-amber-200 font-normal">{PROFILE.name}</span>, a Computer Science &amp; Engineering undergraduate from Bhopal, Madhya Pradesh, passionate about turning complex ideas into smooth, responsive, and memorable web interfaces.
            </p>
            <p>
              Through hackathons and collaborative engineering teams, I have learned to move quickly from concept to working product — combining clean HTML, CSS, JavaScript, and REST APIs with solid fundamentals in Java, OOP, DBMS, SQL, and Data Structures.
            </p>
          </motion.div>

          {/* Education in pure text format */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="pt-6 border-t border-white/20 space-y-4"
          >
            <h3 className="font-mono-code text-xs uppercase tracking-[0.25em] text-amber-200">
              Education
            </h3>
            <div className="space-y-3">
              {EDUCATION.map((item) => (
                <div key={item.degree} className="text-base sm:text-lg text-white/95">
                  <span className="font-normal text-white">{item.degree}</span>
                  <span className="text-white/75"> — {item.institution}</span>
                  <span className="block sm:inline sm:ml-2 font-mono-code text-xs text-amber-200">
                    ({item.period} · {item.score})
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Honors in pure text format */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="pt-6 border-t border-white/20 space-y-4"
          >
            <h3 className="font-mono-code text-xs uppercase tracking-[0.25em] text-amber-200">
              Certifications, Hackathons &amp; Volunteering
            </h3>
            <div className="space-y-3 text-base sm:text-lg text-white/95">
              {CERTIFICATIONS.map((cert) => (
                <p key={cert.title}>
                  <span className="font-normal text-white">{cert.title}</span>
                  <span className="text-white/75"> — {cert.issuer} ({cert.date})</span>
                </p>
              ))}
              {HONORS_AND_VOLUNTEERING.map((entry) => (
                <p key={entry.title}>
                  <span className="font-normal text-white">{entry.title}</span>
                  <span className="text-white/75"> — {entry.detail}</span>
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
