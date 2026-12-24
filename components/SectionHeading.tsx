"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectionHeading({ eyebrow, title, description, id }: Props) {
  const words = title.split(" ");

  return (
    <div className="mb-12 max-w-2xl">
      <motion.p
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease }}
        className="font-mono text-sm font-medium text-accent"
      >
        {`// ${eyebrow}`}
      </motion.p>

      <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08 * i, ease }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </h2>

      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: 0.3, ease }}
        className="mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-accent to-accent2"
      />

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-4 text-muted"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
