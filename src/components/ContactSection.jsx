import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Lock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE, VISITOR_ROLES } from '../data/portfolioData';

const CONTACT_LETTERS = ['C', 'O', 'N', 'T', 'A', 'C', 'T'];

export default function ContactSection({ onOpenOwnerInbox }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.18 });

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
  const [sentToName, setSentToName] = useState('');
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
    setSentToName('');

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
        setSentToName(data.senderName || form.name);
        setForm({
          name: '',
          email: '',
          visitorRole: VISITOR_ROLES[0],
          company: '',
          message: '',
        });
      }
    } catch {
      setErrorMsg(
        'Could not reach the server right now. Please try again or email directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const step1Done = form.name.trim().length >= 2 && form.email.includes('@');
  const step2Done = Boolean(form.visitorRole);
  const step3Done = form.message.trim().length >= 8;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 sm:py-36 px-6 sm:px-12 border-t border-white/15 overflow-hidden"
    >
      {/* 4th Uploaded Image vividly visible in the background */}
      <motion.div style={{ y: bgY, scale: 1.06, willChange: 'transform' }} className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.scenes.contact}
          alt="Warm studio lamp, open notebook and phone backdrop"
          className="w-full h-full object-cover object-center opacity-95 brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/50" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto text-photo-crisp">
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
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.55, delay: inView ? 0.2 : 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-black/30 backdrop-blur-sm px-4 py-1.5 text-xs font-mono-code text-emerald-200"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Open for Internships &amp; Frontend Roles</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Module A (Headline) + Module B (2x2 Interactive Channel Tiles) */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -55 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -55 }}
              transition={{ duration: 0.65, delay: inView ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/20 bg-black/25 backdrop-blur-sm p-6"
            >
              <p className="text-2xl sm:text-[1.7rem] font-light leading-snug text-white">
                Let&apos;s build something{' '}
                <span className="text-amber-200">fast, fluid, and memorable.</span>
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-mono-code text-white/80">
                <MapPin className="w-3.5 h-3.5 text-amber-200" />
                {PROFILE.location}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.92 }}
                transition={{ duration: 0.55, delay: inView ? 0.26 : 0 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="sm:col-span-2 rounded-2xl border border-white/20 bg-black/25 backdrop-blur-sm p-4 flex items-center justify-between gap-3 hover:border-amber-200/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-amber-300/15 border border-amber-300/35 flex items-center justify-center text-amber-200 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-code text-[10px] text-white/70">DIRECT EMAIL</div>
                    <a href={`mailto:${PROFILE.email}`} className="text-sm text-white hover:text-amber-200 truncate block">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="p-2 rounded-full border border-white/20 bg-black/25 text-white hover:border-amber-200 cursor-pointer"
                  title="Copy email"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.92 }}
                transition={{ duration: 0.55, delay: inView ? 0.34 : 0 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="sm:col-span-2 rounded-2xl border border-white/20 bg-black/25 backdrop-blur-sm p-4 flex items-center justify-between gap-3 hover:border-sky-300/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-300/15 border border-sky-300/35 flex items-center justify-center text-sky-200 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-code text-[10px] text-white/70">PHONE</div>
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="text-sm text-white hover:text-sky-200">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  className="p-2 rounded-full border border-white/20 bg-black/25 text-white hover:border-sky-200 cursor-pointer"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </motion.div>

              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.92 }}
                transition={{ duration: 0.55, delay: inView ? 0.4 : 0 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="rounded-2xl border border-white/20 bg-black/25 backdrop-blur-sm p-4 flex items-center justify-between hover:border-white/55 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm text-white">
                  <Github className="w-4 h-4" /> GitHub
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/75" />
              </motion.a>

              <motion.a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.92 }}
                transition={{ duration: 0.55, delay: inView ? 0.46 : 0 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="rounded-2xl border border-white/20 bg-black/25 backdrop-blur-sm p-4 flex items-center justify-between hover:border-sky-300/60 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm text-white">
                  <Linkedin className="w-4 h-4 text-sky-300" /> LinkedIn
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/75" />
              </motion.a>
            </div>
          </div>

          {/* Right Column: Sender-Only Message Console */}
          <motion.div
            initial={{ opacity: 0, x: 70, scale: 0.94 }}
            animate={inView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 70, scale: 0.94 }}
            transition={{ duration: 0.75, delay: inView ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-3xl border border-white/25 bg-black/25 backdrop-blur-md p-6 sm:p-8"
          >
            <div className="grid grid-cols-3 gap-2 pb-5 mb-6 border-b border-white/20 text-[11px] font-mono-code">
              <div className={`flex items-center gap-2 transition-colors ${step1Done ? 'text-amber-200' : 'text-white/60'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step1Done ? 'bg-amber-200 text-zinc-950 border-amber-200' : 'border-white/30'}`}>
                  1
                </span>
                <span>Identity</span>
              </div>
              <div className={`flex items-center gap-2 transition-colors ${step2Done ? 'text-amber-200' : 'text-white/60'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step2Done ? 'bg-amber-200 text-zinc-950 border-amber-200' : 'border-white/30'}`}>
                  2
                </span>
                <span>Role</span>
              </div>
              <div className={`flex items-center gap-2 transition-colors ${step3Done ? 'text-amber-200' : 'text-white/60'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step3Done ? 'bg-amber-200 text-zinc-950 border-amber-200' : 'border-white/30'}`}>
                  3
                </span>
                <span>Message</span>
              </div>
            </div>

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
                      <motion.button
                        key={role}
                        type="button"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setForm({ ...form, visitorRole: role })}
                        className={`px-3.5 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                          selected
                            ? 'border-amber-200 bg-amber-200 text-zinc-950 font-medium'
                            : 'border-white/25 bg-black/20 text-white/90 hover:border-white/60'
                        }`}
                      >
                        {role}
                      </motion.button>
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

              {sentToName && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-emerald-200 border-l-2 border-emerald-300 pl-3 py-1"
                >
                  Thank you, <strong>{sentToName}</strong> — your message has been delivered directly to Shivang.
                </motion.div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 font-medium text-sm px-7 py-3 hover:bg-amber-200 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </motion.button>
                <span className="font-mono-code text-[11px] text-white/75">
                  Direct to Shivang&apos;s private inbox
                </span>
              </div>
            </form>
          </motion.div>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono-code text-white/75">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <div className="flex items-center gap-4">
            <span>Bhopal, Madhya Pradesh · Frontend &amp; Web Developer</span>
            <button
              type="button"
              onClick={onOpenOwnerInbox}
              title="Owner Login"
              className="inline-flex items-center gap-1 text-white/50 hover:text-amber-200 transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Owner</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
