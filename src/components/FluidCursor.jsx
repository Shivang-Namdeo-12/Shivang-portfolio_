import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function FluidCursor() {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 32, stiffness: 360, mass: 0.35 });
  const smoothY = useSpring(mouseY, { damping: 32, stiffness: 360, mass: 0.35 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e) => {
      if (!visible) setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target;
      setHoveringInteractive(
        Boolean(target && target.closest('a, button, input, select, textarea, [data-cursor-expand]'))
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          width: hoveringInteractive ? 42 : 20,
          height: hoveringInteractive ? 42 : 20,
          borderColor: hoveringInteractive
            ? 'rgba(253, 230, 138, 0.85)'
            : 'rgba(255, 255, 255, 0.45)',
          backgroundColor: hoveringInteractive
            ? 'rgba(251, 191, 36, 0.08)'
            : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        className="fixed top-0 left-0 rounded-full border"
      />
    </div>
  );
}
