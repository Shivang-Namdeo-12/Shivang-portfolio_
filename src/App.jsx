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
  const [introKey, setIntroKey] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [inquiryCount, setInquiryCount] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.totalInquiries === 'number') {
          setInquiryCount(data.totalInquiries);
        }
      })
      .catch(() => {});
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroDone(false);
    setIntroKey((k) => k + 1);
  };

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
          onReplayIntro={handleReplayIntro}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenInbox={() => setInboxOpen(true)}
          inquiryCount={inquiryCount}
        />

        <main>
          <HeroParticleIntro
            introKey={introKey}
            introDone={introDone}
            onIntroComplete={handleIntroComplete}
          />
          <AboutLineWriter />
          <SkillsShowcase />
          <ProjectsShowcase />
          <ContactSection
            onInquirySaved={() => setInquiryCount((c) => c + 1)}
          />
        </main>

        <AboutDrawer open={aboutOpen} onClose={() => setAboutOpen(false)} />

        <InboxModal
          open={inboxOpen}
          onClose={() => setInboxOpen(false)}
          onCountChange={setInquiryCount}
        />
      </div>
    </MotionConfig>
  );
}
