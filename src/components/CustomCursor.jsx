import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Animate UI precision spring configuration
  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.2 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.2 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleHover = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('.project-card') ||
        target.hasAttribute('data-cursor')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);
    document.body.addEventListener('mouseleave', () => setIsVisible(false));
    document.body.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999]">
      {/* Center Bronze Dot */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-primary pointer-events-none"
      />
      {/* Expanding Ring with Blur bridge */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          marginLeft: isHovered ? -24 : -14,
          marginTop: isHovered ? -24 : -14,
          borderColor: isHovered ? '#79542e' : '#d4c4b7',
          backgroundColor: isHovered ? 'rgba(121, 84, 46, 0.06)' : 'transparent'
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="fixed top-0 left-0 border border-outline-variant pointer-events-none"
      />
    </div>
  );
}