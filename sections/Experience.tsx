"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StaggerChips from "@/components/StaggerChips";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          eyebrow="experience"
          title="Professional experience"
          description="Where I've worked and what I've delivered."
        />

        <div ref={trackRef} className="relative">
          {/* Timeline line that draws itself as you scroll */}
          <div aria-hidden className="absolute bottom-2 left-[17px] top-2 w-0.5 rounded bg-line" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-2 left-[17px] top-2 w-0.5 origin-top rounded bg-gradient-to-b from-accent to-accent2"
          />

          <ol className="space-y-10 pl-12 sm:pl-14">
            {experiences.map((exp, i) => (
              <li key={`${exp.company}-${exp.period}`} className="relative">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  className="absolute -left-12 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg text-accent shadow-soft sm:-left-14"
                >
                  <Briefcase className="h-4 w-4" />
                </motion.span>

                <Reveal direction="right">
                  <article className="card p-6 transition hover:border-accent/50 hover:shadow-glow sm:p-7">
                    <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <p className="gradient-text font-semibold">{exp.company}</p>
                      </div>
                      <div className="text-sm text-muted sm:text-right">
                        <p className="font-mono">{exp.period}</p>
                        {exp.type ? <p>{exp.type}</p> : null}
                        {i === 0 ? (
                          <span className="mt-1 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            Current
                          </span>
                        ) : null}
                      </div>
                    </header>

                    <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-sm text-muted sm:grid-cols-2">
                      {exp.highlights.map((h, j) => (
                        <motion.li
                          key={h}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-30px" }}
                          transition={{ duration: 0.4, delay: 0.1 + j * 0.06 }}
                          className="flex gap-2.5"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent2" aria-hidden />
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <StaggerChips items={exp.tech} label="Technologies used" className="mt-5" />
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
