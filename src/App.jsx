import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import FluidCursor from './components/FluidCursor';
import Navbar from './components/Navbar';
import HeroParticleIntro from './components/HeroParticleIntro';
import AboutLineWriter from './components/AboutLineWriter';
import SkillsShowcase from './components/SkillsShowcase';
import ProjectsShowcase from './components/ProjectsShowcase';
import ContactSection from './components/ContactSection';
import AboutDrawer from './components/AboutDrawer';
import InboxModal from './components/InboxModal';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  // Always start from the very top (Hero intro) on page load/refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const resetTop = () => window.scrollTo(0, 0);
    window.addEventListener('beforeunload', resetTop);

    const checkHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#owner') {
        setInboxOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setInboxOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('beforeunload', resetTop);
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090807] text-zinc-100 relative">
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-300 via-orange-400 to-sky-400 origin-left z-50"
        />

        <FluidCursor />

        <Navbar
          introDone={introDone}
          onOpenAbout={() => setAboutOpen(true)}
        />

        <main>
          <HeroParticleIntro
            introKey={0}
            introDone={introDone}
            onIntroComplete={handleIntroComplete}
          />
          <AboutLineWriter />
          <SkillsShowcase />
          <ProjectsShowcase />
          <ContactSection onOpenOwnerInbox={() => setInboxOpen(true)} />
        </main>

        <AboutDrawer open={aboutOpen} onClose={() => setAboutOpen(false)} />

        <InboxModal open={inboxOpen} onClose={() => setInboxOpen(false)} />
      </div>
    </MotionConfig>
  );
}
