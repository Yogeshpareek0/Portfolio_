"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { education, experiences, heroIntro, heroRoles, projects, site, stats } from "@/data/portfolio";
import SocialLinks from "@/components/SocialLinks";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useIntro } from "@/components/IntroProvider";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function RoleTyper({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!active) return;
    const full = heroRoles[index];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setText(full);
      const t = window.setTimeout(() => setIndex((i) => (i + 1) % heroRoles.length), 2600);
      return () => window.clearTimeout(t);
    }
    const delay = !deleting && text === full ? 1600 : deleting ? 35 : 70;
    const t = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % heroRoles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [active, text, deleting, index]);

  return (
    <span className="font-mono text-base text-accent sm:text-lg" aria-live="off">
      {text}
      <span className="animate-blink ml-0.5 inline-block w-[2px] bg-accent align-middle">&nbsp;</span>
    </span>
  );
}

export default function Hero() {
  const { ready } = useIntro();

  // Each element fades up once the intro loader starts lifting.
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.7, delay, ease },
  });

  const [first, ...rest] = site.name.split(" ");
  const job = experiences[0];
  const project = projects[0];
  const study = education[0];

  const facts = [
    { label: "Working at", value: job.company, note: job.period },
    { label: "Live project", value: project.name, note: project.tagline, href: project.liveUrl },
    { label: "Studying", value: `${study.degree}, ${study.institution}`, note: study.year },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pt-36"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <h1
              id="hero-title"
              className="text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]"
            >
              <motion.span className="block text-muted" {...fade(0)}>
                Hi, I&apos;m
              </motion.span>{" "}
              <motion.span className="inline-block" {...fade(0.1)}>
                {first}
              </motion.span>{" "}
              <motion.span className="inline-block" {...fade(0.2)}>
                {rest.join(" ")}
              </motion.span>
            </h1>

            <motion.div {...fade(0.3)} className="mt-5 h-8">
              <RoleTyper active={ready} />
            </motion.div>

            <motion.p
              {...fade(0.4)}
              className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
            >
              {heroIntro}
            </motion.p>

            <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View Projects <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
              <a href={site.resumePath} download={site.resumeFileName} className="btn-ghost">
                <Download className="h-4 w-4" aria-hidden /> Download Resume
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail className="h-4 w-4" aria-hidden /> Contact Me
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            aria-label="Profile at a glance"
            className="card min-w-0 overflow-hidden"
          >
            <div className="flex items-center gap-4 border-b border-line p-5 sm:p-6">
              {/* Monogram: swap for a photo by using a next/image here. */}
              <span
                aria-hidden
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent font-display text-xl font-bold tracking-tight text-on-accent"
              >
                YP
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold tracking-tight">{site.name}</p>
                <p className="text-sm text-muted">{site.title}</p>
              </div>
              <SocialLinks />
            </div>
            <dl className="divide-y divide-line px-5 sm:px-6">
              {facts.map((f) => (
                <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="label sm:pt-1">{f.label}</dt>
                  <dd className="min-w-0">
                    {f.href ? (
                      <a
                        href={f.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent"
                      >
                        {f.value}
                        <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="font-medium">{f.value}</span>
                    )}
                    <span className="mt-0.5 block text-sm text-muted">{f.note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        <motion.dl
          {...fade(0.6)}
          className="mt-12 grid grid-cols-2 gap-y-8 border-t border-line pt-8 sm:mt-16 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end pr-4">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {ready ? <AnimatedCounter value={s.value} /> : <span className="opacity-0">{s.value}</span>}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
