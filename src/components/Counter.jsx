import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

export default function Counter({ value, duration = 1.6 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const shouldReduceMotion = useReducedMotion();

  const numMatch = String(value || '').match(/\d+/);
  const target = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = String(value || '').replace(/\d+/g, '');

  const [displayVal, setDisplayVal] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      if (shouldReduceMotion) setDisplayVal(target);
      return;
    }

    let startTime = null;
    const totalMs = duration * 1000;

    const animateNumber = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / totalMs, 1);
      // Modern ease-out expo curve from Motion standards
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayVal(Math.floor(ease * target));

      if (progress < 1) {
        requestAnimationFrame(animateNumber);
      } else {
        setDisplayVal(target);
      }
    };

    requestAnimationFrame(animateNumber);
  }, [isInView, target, duration, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums inline-block">
      {displayVal}{suffix}
    </span>
  );
}