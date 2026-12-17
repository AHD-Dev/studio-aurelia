import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function MotionReveal({
  children,
  className = '',
  delay = 0,
  y = 35,
  duration = 0.8,
  amount = 0.15,
}) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Emil Kowalski / Motion luxury curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}