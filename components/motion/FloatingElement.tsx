"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  /** Inline styles forwarded to the wrapper */
  style?: React.CSSProperties;
  /** Float amplitude in px */
  amplitude?: number;
  /** Duration of one cycle in seconds */
  duration?: number;
  /** Delay before starting */
  delay?: number;
}

export function FloatingElement({
  children,
  className,
  style,
  amplitude = 8,
  duration = 4,
  delay = 0,
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [-amplitude / 2, amplitude / 2, -amplitude / 2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface WobbleProps {
  children: ReactNode;
  className?: string;
}

/** Subtle wobble on hover — for buttons/stickers */
export function WobbleHover({ children, className }: WobbleProps) {
  return (
    <motion.div
      whileHover={{
        rotate: [0, -1.5, 1.5, -0.5, 0],
        transition: { duration: 0.4 },
      }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
