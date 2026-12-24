"use client";

import { motion } from "framer-motion";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
const chip = {
  hidden: { opacity: 0, scale: 0.92, y: 6 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 320, damping: 28 } },
};

/** Chips that pop in one after another when scrolled into view. */
export default function StaggerChips({
  items,
  label,
  className = "",
  chipClassName = "chip",
}: {
  items: string[];
  label?: string;
  className?: string;
  chipClassName?: string;
}) {
  return (
    <motion.ul
      aria-label={label}
      className={`flex flex-wrap gap-2 ${className}`}
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px 0px" }}
    >
      {items.map((t) => (
        <motion.li key={t} variants={chip} className={chipClassName}>
          {t}
        </motion.li>
      ))}
    </motion.ul>
  );
}
