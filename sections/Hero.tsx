"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { heroIntro, heroRoles, site, stats } from "@/data/portfolio";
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
    <span className="font-mono text-base text-accent2 sm:text-lg" aria-live="off">
      {text}
      <span className="animate-blink ml-0.5 inline-block w-[2px] bg-accent2 align-middle">&nbsp;</span>
    </span>
  );
}

export default function Hero() {
  const { ready } = useIntro();
  const { scrollY } = useScroll();
  const blobA = useTransform(scrollY, [0, 700], [0, 140]);
  const blobB = useTransform(scrollY, [0, 700], [0, -100]);

  // Each element fades up once the intro loader starts lifting.
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.7, delay, ease },
  });

  const [first, ...rest] = site.name.split(" ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <motion.div
        style={{ y: blobA }}
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/20 blur-[120px]"
        aria-hidden
      />
      <motion.div
        style={{ y: blobB }}
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-accent2/20 blur-[120px]"
        aria-hidden
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {site.experienceYears} years building production .NET applications
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <motion.span className="inline-block" {...fade(0.1)}>
              Hi, I&apos;m
            </motion.span>{" "}
            <motion.span className="gradient-text inline-block" {...fade(0.2)}>
              {first}
            </motion.span>{" "}
            <motion.span className="gradient-text inline-block" {...fade(0.3)}>
              {rest.join(" ")}
            </motion.span>
          </h1>

          <motion.div {...fade(0.4)} className="mt-4 h-8">
            <RoleTyper active={ready} />
          </motion.div>

          <motion.p
            {...fade(0.5)}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {heroIntro}
          </motion.p>

          <motion.div {...fade(0.6)} className="mt-8 flex flex-wrap gap-3">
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

          <motion.div {...fade(0.7)} className="mt-8">
            <SocialLinks />
          </motion.div>
        </div>

        {/* Profile placeholder: swap for a photo by adding an <Image> here. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="animate-float relative">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
              className="absolute -inset-8 rounded-full border-2 border-dashed border-accent/30"
            />
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 to-accent2/40 blur-2xl"
              aria-hidden
            />
            <div className="card relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem]">
              <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
              <span
                className="gradient-text relative text-8xl font-black tracking-tighter sm:text-9xl"
                aria-hidden
              >
                YP
              </span>
              <span className="sr-only">Profile placeholder for {site.name}</span>
            </div>
            <div className="glass absolute -bottom-5 -left-3 rounded-2xl px-4 py-3 shadow-soft sm:-left-8">
              <p className="gradient-text text-2xl font-bold">
                {ready ? <AnimatedCounter value={stats[1].value} /> : "0"}
              </p>
              <p className="text-xs text-muted">{stats[1].label}</p>
            </div>
            <div className="glass absolute -right-3 -top-4 rounded-2xl px-4 py-3 shadow-soft sm:-right-6">
              <p className="gradient-text text-2xl font-bold">
                {ready ? <AnimatedCounter value={stats[0].value} /> : "0"}
              </p>
              <p className="text-xs text-muted">{stats[0].label}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
