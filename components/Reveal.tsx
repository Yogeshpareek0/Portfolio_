"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "left" | "right" | "scale";

type Props = {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
};

const from: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 20 },
  left: { x: -20 },
  right: { x: 20 },
  scale: { scale: 0.97 },
};

/** Fades content in once as it scrolls into view, from the chosen direction. */
export default function Reveal({ children, delay = 0, direction = "up", className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...from[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
