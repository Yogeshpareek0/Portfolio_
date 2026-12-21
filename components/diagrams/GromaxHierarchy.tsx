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
      className="rounded-2xl border border-line bg-bg/50 p-4 sm:p-6"
      aria-label="Gromax hierarchy: National Sales Head, State Head, Area Manager, Territory Manager, Dealer"
    >
      <figcaption className="mb-5 text-center">
        <p className="font-mono text-xs text-accent">Gromax dealer hierarchy</p>
        <p className="mt-1 text-xs text-muted">Role-specific dashboard at every level</p>
      </figcaption>

      <div className="flex flex-col items-center">
        {gromaxHierarchy.map((lvl, i) => {
          const isDealer = i === last;
          return (
            <Fragment key={lvl.code}>
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: `${64 + i * 9}%` }}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition hover:-translate-y-0.5 hover:shadow-glow sm:px-4 sm:py-3 ${
                  isDealer
                    ? "border-accent2/50 bg-accent2/10"
                    : "border-accent/30 bg-accent/5 hover:border-accent/60"
                }`}
              >
                <span
                  className={`flex h-9 min-w-[2.25rem] shrink-0 items-center justify-center rounded-lg px-1.5 text-xs font-bold text-white sm:h-10 sm:text-sm ${
                    isDealer
                      ? "bg-gradient-to-br from-accent2 to-accent"
                      : "bg-gradient-to-br from-accent to-accent2"
                  }`}
                >
                  {lvl.code}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium sm:text-sm">
                  {lvl.title}
                </span>
                {lvl.badge ? (
                  <span className="shrink-0 rounded-full bg-accent2/20 px-2 py-0.5 text-xs font-bold text-accent2">
                    {lvl.badge}
                  </span>
                ) : null}
                {lvl.whatsapp ? (
                  <span
                    className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400"
                    title="Receives automated WhatsApp reports & reminders"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden />
                    <span className="hidden sm:inline">WhatsApp</span>
                    <span className="sr-only">Receives WhatsApp reports and reminders</span>
                  </span>
                ) : null}
              </motion.div>

              {i < last ? (
                <div aria-hidden className="relative h-6 w-px bg-gradient-to-b from-accent/60 to-accent/20">
                  <span
                    className="absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 animate-dropY rounded-full bg-accent2 shadow-[0_0_8px_rgb(var(--accent2))]"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted">
        <MessageCircle className="h-3 w-3 text-emerald-500" aria-hidden />
        Automated reports &amp; reminders go to SH, AM and TM
      </p>
    </figure>
  );
}
