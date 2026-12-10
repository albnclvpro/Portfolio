"use client";

import { motion, useAnimationControls, useReducedMotion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";

const movements = {
  server: { opacity: [1, 0.35, 1, 0.55, 1] },
  shield: { scaleX: [1, 0.75, 1], opacity: [1, 0.5, 1] },
  bot: { scaleY: [1, 0.65, 1, 1, 0.8, 1] },
  workflow: { x: [0, 3, -2, 0], opacity: [1, 0.6, 1, 1] },
  code: { scaleX: [1, 1.25, 1] },
  briefcase: { y: [0, -4, 0, -1, 0] },
  graduation: { rotate: [0, -12, 6, 0] },
  balance: { rotate: [0, 10, -10, 4, 0] },
  data: { y: [0, -2, 2, 0], scaleY: [1, 0.85, 1.1, 1] },
  rss: { scale: [1, 1.15, 1], opacity: [1, 0.5, 1] },
  paw: { rotate: [0, -8, 8, 0], y: [0, -2, 0, 0] },
  chart: { scaleY: [1, 0.6, 1.15, 1] },
  heart: { scale: [1, 1.18, 1, 1.1, 1] },
  dashboard: { scaleX: [1, 0.9, 1], y: [0, -2, 0] },
} satisfies Record<string, TargetAndTransition>;

export type IconMovement = keyof typeof movements;

interface AnimatedIconProps {
  children: ReactNode;
  movement: IconMovement;
  className?: string;
}

/** Decorative Lucide icon: one viewport play, replay on pointer hover. */
export default function AnimatedIcon({ children, movement, className = "" }: AnimatedIconProps) {
  const reducedMotion = useReducedMotion();
  const controls = useAnimationControls();
  const classes = `inline-flex shrink-0 items-center justify-center text-primary ${className}`;

  // A plain span also cancels an ongoing animation when the preference changes.
  if (reducedMotion) {
    return <span aria-hidden="true" className={classes}>{children}</span>;
  }

  const play = () => {
    // null means the preference is not known yet: keep the server render static.
    if (reducedMotion !== false) return;
    void controls.start({
      ...movements[movement],
      transition: { duration: 0.6, ease: "easeInOut" },
    });
  };

  return (
    <motion.span
      aria-hidden="true"
      className={classes}
      initial={false}
      animate={controls}
      viewport={{ once: true, amount: 1 }}
      onViewportEnter={play}
      onHoverStart={play}
    >
      {children}
    </motion.span>
  );
}
