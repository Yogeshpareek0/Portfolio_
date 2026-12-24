"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Check } from "lucide-react";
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
          title="Professional experience"
          description="Where I've worked and what I've delivered."
        />

        <div ref={trackRef} className="relative">
          {/* Timeline line that draws itself as you scroll */}
          <div aria-hidden className="absolute bottom-2 left-[17px] top-2 w-px bg-line" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-2 left-[17px] top-2 w-px origin-top bg-accent"
          />

          <ol className="space-y-6 pl-12 sm:pl-14">
            {experiences.map((exp, i) => (
              <li key={`${exp.company}-${exp.period}`} className="relative">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-60px 0px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.1 }}
                  className="absolute -left-12 top-6 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-raised text-accent sm:-left-14"
                >
                  <Briefcase className="h-4 w-4" />
                </motion.span>

                <Reveal>
                  <article className="card card-hover split lg:grid-cols-[1fr_1.7fr]">
                    <header className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <p className="font-mono text-sm text-muted">{exp.period}</p>
                        {i === 0 ? (
                          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{exp.company}</h3>
                      <p className="mt-1 font-medium text-accent">{exp.role}</p>
                      {exp.type ? <p className="mt-1 text-sm text-muted">{exp.type}</p> : null}
                      <StaggerChips items={exp.tech} label="Technologies used" className="mt-5" />
                    </header>

                    <ul className="grid content-center gap-x-8 gap-y-3.5 text-[0.9375rem] leading-relaxed sm:grid-cols-2">
                      {exp.highlights.map((h, j) => (
                        <motion.li
                          key={h}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-30px 0px" }}
                          transition={{ duration: 0.4, delay: 0.1 + j * 0.05 }}
                          className="flex gap-3"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>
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
