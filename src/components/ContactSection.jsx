import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE, VISITOR_ROLES } from '../data/portfolioData';

const CONTACT_LETTERS = ['C', 'O', 'N', 'T', 'A', 'C', 'T'];

export default function ContactSection({ onInquirySaved }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.22 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const [form, setForm] = useState({
    name: '',
    email: '',
    visitorRole: VISITOR_ROLES[0],
    company: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setFieldErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setErrorMsg(
          data.error || 'Please review the highlighted fields and try again.'
        );
      } else {
        setSubmittedInquiry(data.inquiry);
        setForm({
          name: '',
          email: '',
          visitorRole: VISITOR_ROLES[0],
          company: '',
          message: '',
        });
        if (onInquirySaved) onInquirySaved(data.inquiry);
      }
    } catch {
      setErrorMsg(
        'Could not reach the backend API server. Make sure the Node server is running on port 3001.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 sm:py-36 px-6 sm:px-12 border-t border-white/15 overflow-hidden"
    >
      {/* 4th Uploaded Image vividly visible in the background */}
      <motion.div style={{ y: bgY, scale: 1.06 }} className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.scenes.contact}
          alt="Warm studio lamp, open notebook and phone backdrop"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/50" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto text-photo-crisp">
        {/* Letter-by-letter pop-up heading matching PROJECTS */}
        <div className="pb-6 mb-12 border-b border-white/25 flex flex-wrap items-end justify-between gap-4">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.45 }}
              className="block font-mono-code text-xs tracking-[0.28em] uppercase text-amber-200"
            >
              04 · Connect
            </motion.span>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-semibold tracking-[0.12em] text-white flex overflow-hidden">
              {CONTACT_LETTERS.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 42 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </div>

          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-mono-code text-xs text-white/80"
          >
            {PROFILE.location}
          </motion.span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Sequential pop-up editorial contact details */}
          <motion.div
            initial={{ opacity: 0, y: 95, scale: 0.94 }}
            animate={
              inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 95, scale: 0.94 }
            }
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-8 font-light"
          >
            <p className="text-2xl sm:text-3xl leading-snug text-white">
              Looking for a dedicated{' '}
              <span className="text-amber-200">Frontend &amp; Web Developer</span>{' '}
              who cares about fluid craft? Let&apos;s talk.
            </p>

            <div className="space-y-5 pt-2">
              <div className="group border-b border-white/25 pb-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono-code text-[10px] tracking-widest text-white/70">
                    EMAIL
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base sm:text-lg text-white hover:text-amber-200 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="p-2 rounded-full border border-white/25 bg-black/20 text-white hover:border-amber-200 cursor-pointer"
                  title="Copy email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="group border-b border-white/25 pb-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono-code text-[10px] tracking-widest text-white/70">
                    PHONE
                  </div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-base sm:text-lg text-white hover:text-amber-200 transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  className="p-2 rounded-full border border-white/25 bg-black/20 text-white hover:border-amber-200 cursor-pointer"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-5 pt-2 text-sm">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-amber-200 transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-amber-200 transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Sequential pop-up Recruiter Connect Card */}
          <motion.div
            initial={{ opacity: 0, y: 110, scale: 0.92 }}
            animate={
              inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 110, scale: 0.92 }
            }
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="lg:col-span-7 rounded-3xl border border-white/25 bg-black/25 backdrop-blur-md p-6 sm:p-9 transition-shadow duration-300 hover:border-white/40 hover:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.8)]"
          >
            <form onSubmit={handleSubmit} className="space-y-6 font-light">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono-code text-[11px] tracking-widest text-white/80 mb-1">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="w-full bg-transparent border-b border-white/35 py-2.5 text-base text-white placeholder:text-white/45 focus:outline-none focus:border-amber-200 transition-colors"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block font-mono-code text-[11px] tracking-widest text-white/80 mb-1">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="recruiter@company.com"
                    className="w-full bg-transparent border-b border-white/35 py-2.5 text-base text-white placeholder:text-white/45 focus:outline-none focus:border-amber-200 transition-colors"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-mono-code text-[11px] tracking-widest text-white/80 mb-2.5">
                  WHO ARE YOU? *
                </label>
                <div className="flex flex-wrap gap-2">
                  {VISITOR_ROLES.map((role) => {
                    const selected = form.visitorRole === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setForm({ ...form, visitorRole: role })}
                        className={`px-3.5 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                          selected
                            ? 'border-amber-200 bg-amber-200 text-zinc-950 font-medium'
                            : 'border-white/25 bg-black/20 text-white/90 hover:border-white/60'
                        }`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.visitorRole && (
                  <p className="mt-1 text-xs text-rose-300">{fieldErrors.visitorRole}</p>
                )}
              </div>

              <div>
                <label className="block font-mono-code text-[11px] tracking-widest text-white/80 mb-1">
                  COMPANY / ORGANIZATION (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company or team name"
                  className="w-full bg-transparent border-b border-white/35 py-2.5 text-base text-white placeholder:text-white/45 focus:outline-none focus:border-amber-200 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-code text-[11px] tracking-widest text-white/80 mb-1">
                  MESSAGE *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the opportunity or project..."
                  className="w-full bg-transparent border-b border-white/35 py-2.5 text-base text-white placeholder:text-white/45 focus:outline-none focus:border-amber-200 transition-colors resize-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-rose-300">{fieldErrors.message}</p>
                )}
              </div>

              {errorMsg && (
                <div className="text-xs text-rose-200 border-l-2 border-rose-400 pl-3 py-1">
                  {errorMsg}
                </div>
              )}

              {submittedInquiry && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-emerald-200 border-l-2 border-emerald-300 pl-3 py-1"
                >
                  Thank you, <strong>{submittedInquiry.name}</strong> — your note is saved to SQLite (Inquiry #{submittedInquiry.id}).
                </motion.div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 font-medium text-sm px-7 py-3 hover:bg-amber-200 transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="font-mono-code text-[11px] text-white/70">
                  Saved via Express + SQLite
                </span>
              </div>
            </form>
          </motion.div>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono-code text-white/75">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Bhopal, Madhya Pradesh · Frontend &amp; Web Developer</span>
        </footer>
      </div>
    </section>
  );
}
