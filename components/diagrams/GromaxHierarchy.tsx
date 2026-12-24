"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { gromaxHierarchy } from "@/data/portfolio";

/**
 * Gromax dealer hierarchy as a pyramid:
 * National Sales Head → State Head → Area Manager → Territory Manager → Dealer.
 */
export default function GromaxHierarchy() {
  const last = gromaxHierarchy.length - 1;

  return (
    <figure
      aria-label="Gromax hierarchy: National Sales Head, State Head, Area Manager, Territory Manager, Dealer"
    >
      <figcaption className="mb-6">
        <p className="font-display font-semibold">Gromax dealer hierarchy</p>
        <p className="mt-1 text-sm text-muted">Role-specific dashboard at every level</p>
      </figcaption>

      <div className="flex flex-col items-center">
        {gromaxHierarchy.map((lvl, i) => {
          const isDealer = i === last;
          return (
            <Fragment key={lvl.code}>
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px 0px" }}
                transition={{ duration: 0.5, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: `${76 + i * 6}%` }}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors sm:px-4 sm:py-3 ${
                  isDealer
                    ? "border-accent/50 bg-accent/10"
                    : "border-line bg-raised hover:border-accent/50"
                }`}
              >
                <span
                  className={`flex h-9 min-w-[2.25rem] shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-xs font-semibold sm:h-10 ${
                    isDealer
                      ? "bg-accent text-on-accent"
                      : "bg-accent/10 text-accent"
                  }`}
                >
                  {lvl.code}
                </span>
                <span className="min-w-0 flex-1 text-xs font-medium sm:text-sm">
                  {lvl.title}
                </span>
                {lvl.badge ? (
                  <span className="shrink-0 font-display text-base font-bold text-accent">
                    {lvl.badge}
                  </span>
                ) : null}
                {lvl.whatsapp ? (
                  <span
                    className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-[0.6875rem] font-medium text-emerald-600 dark:text-emerald-400"
                    title="Receives automated WhatsApp reports & reminders"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden />
                    <span className="hidden sm:inline">WhatsApp</span>
                    <span className="sr-only">Receives WhatsApp reports and reminders</span>
                  </span>
                ) : null}
              </motion.div>

              {i < last ? (
                <div aria-hidden className="relative h-6 w-px bg-line">
                  <span
                    className="absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 animate-dropY rounded-full bg-accent"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs text-muted">
        <MessageCircle className="h-3 w-3 text-emerald-500" aria-hidden />
        Automated reports &amp; reminders go to SH, AM and TM
      </p>
    </figure>
  );
}
