import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Inbox, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({
  introDone,
  onReplayIntro,
  onOpenAbout,
  onOpenInbox,
  inquiryCount,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : -14 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#070709]/75 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-heading text-base sm:text-lg font-medium tracking-tight text-white hover:text-amber-200 transition-colors"
        >
          {PROFILE.name}
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-200">
          <a href="#intro" className="hover:text-white transition-colors">
            Introduction
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenAbout}
            className="hover:text-amber-300 transition-colors cursor-pointer"
          >
            About
          </button>
          <a href="#contact" className="hover:text-white transition-colors">
            Contacts
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAbout}
            className="md:hidden rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-zinc-200 hover:text-white cursor-pointer"
          >
            About
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay particle intro"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 backdrop-blur-md px-3 py-1.5 text-xs text-zinc-300 hover:text-white hover:border-amber-300/50 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            type="button"
            onClick={onOpenInbox}
            title="View SQLite recruiter inbox"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-400/20 transition cursor-pointer"
          >
            <Inbox className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Inbox</span>
            {typeof inquiryCount === 'number' && (
              <span className="rounded-full bg-amber-300 text-zinc-950 px-1.5 py-0.2 text-[10px] font-bold">
                {inquiryCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
