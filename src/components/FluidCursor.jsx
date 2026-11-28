import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function FluidCursor() {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 280, mass: 0.45 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 280, mass: 0.45 });

  const haloX = useSpring(mouseX, { damping: 35, stiffness: 140, mass: 0.8 });
  const haloY = useSpring(mouseY, { damping: 35, stiffness: 140, mass: 0.8 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target;
      if (target && target.closest('a, button, input, select, textarea, [data-cursor-expand]')) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      {/* Ambient fluid glow following cursor */}
      <motion.div
        style={{
          x: haloX,
          y: haloY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hoveringInteractive ? 1.45 : 1,
          opacity: hoveringInteractive ? 0.28 : 0.16,
        }}
        transition={{ duration: 0.25 }}
        className="w-64 h-64 rounded-full bg-radial from-amber-400/50 via-amber-300/15 to-transparent blur-2xl"
      />
      {/* Crisp magnetic ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hoveringInteractive ? 44 : 22,
          height: hoveringInteractive ? 44 : 22,
          borderColor: hoveringInteractive
            ? 'rgba(251, 191, 36, 0.85)'
            : 'rgba(255, 255, 255, 0.45)',
          backgroundColor: hoveringInteractive
            ? 'rgba(251, 191, 36, 0.08)'
            : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="fixed top-0 left-0 rounded-full border"
      />
    </div>
  );
}
