"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  description?: string;
  id?: string;
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Title on the left, supporting line on the right; stacks below lg. */
export default function SectionHeading({ title, description, id }: Props) {
  const words = title.split(" ");

  return (
    <div className="mb-8 grid gap-3 sm:mb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
      {/* The h2 is what's observed: the words start fully clipped, so they never count as in view. */}
      <motion.h2
        id={id}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px 0px" }}
        className="text-3xl font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[2.5rem]"
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
              transition={{ duration: 0.6, delay: 0.05 * i, ease }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px 0px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md leading-relaxed text-muted lg:pb-1.5"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
