"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/portfolio";

type Phase = "loading" | "exit" | "gone";

const DURATION = 2800; // ms the loader stays before lifting
const EXIT_MS = 900;

export default function IntroLoader({ onReveal }: { onReveal: () => void }) {
    const [phase, setPhase] = useState<Phase>("loading");
    const [progress, setProgress] = useState(0);

    // Count 0 → 100, then lift the curtain.
    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const total = reduced ? 400 : DURATION;
        const start = performance.now();
        let raf = 0;

        const tick = (now: number) => {
            const t = Math.min((now - start) / total, 1);
            const eased = 1 - Math.pow(1 - t, 2.2);
            setProgress(Math.round(eased * 100));
            if (t < 1) raf = requestAnimationFrame(tick);
            else setPhase((p) => (p === "loading" ? "exit" : p));
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    useEffect(() => {
        if (phase !== "exit") return;
        onReveal();
        const t = window.setTimeout(() => setPhase("gone"), EXIT_MS);
        return () => window.clearTimeout(t);
    }, [phase, onReveal]);

    // Block page scroll while the loader is on screen.
    useEffect(() => {
        if (phase === "gone") return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, [phase]);

    if (phase === "gone") return null;

    const exiting = phase === "exit";
    const ease: [number, number, number, number] = [0.76, 0, 0.24, 1];
    const curtain = { duration: 0.85, ease };

    return (
        <div className="fixed inset-0 z-[100]" role="status" aria-label="Loading portfolio">
            {/* Curtain halves */}
            <motion.div
                className="absolute inset-x-0 top-0 h-1/2 bg-bg"
                animate={{ y: exiting ? "-100%" : "0%" }}
                transition={curtain}
            />
            <motion.div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-bg"
                animate={{ y: exiting ? "100%" : "0%" }}
                transition={curtain}
            />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]" aria-hidden />

            {/* Center content */}
            <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center px-6"
                animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.08 : 1 }}
                transition={{ duration: 0.45 }}
            >
                <div className="relative h-32 w-32">
                    <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                        <defs>
                            <linearGradient id="intro-ring" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0" style={{ stopColor: "rgb(var(--accent))" }} />
                                <stop offset="1" style={{ stopColor: "rgb(var(--accent2))" }} />
                            </linearGradient>
                        </defs>
                        <circle cx="60" cy="60" r="54" fill="none" strokeWidth="2" style={{ stroke: "rgb(var(--line))" }} />
                        <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke="url(#intro-ring)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            pathLength={1}
                            strokeDasharray={`${progress / 100} 1`}
                            strokeDashoffset={0}
                            style={{ transition: "stroke-dasharray 0.12s linear" }}
                        />
                    </svg>
                    <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="gradient-text absolute inset-0 flex items-center justify-center text-5xl font-black tracking-tighter"
                    >
                        YP
                    </motion.span>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-8 text-xl font-semibold tracking-wide sm:text-2xl"
                >
                    {site.name}
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.75 }}
                    className="mt-1.5 font-mono text-xs text-accent2 sm:text-sm"
                >
                    {site.tagline}
                </motion.p>

                <div className="mt-8 w-56 sm:w-64">
                    <div className="h-1 overflow-hidden rounded-full bg-line">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="mt-2 text-center font-mono text-xs tabular-nums text-muted">{progress}%</p>
                </div>

                <button
                    type="button"
                    onClick={() => setPhase((p) => (p === "loading" ? "exit" : p))}
                    className="absolute bottom-6 right-6 rounded-lg px-3 py-2 text-xs font-medium text-muted transition hover:text-fg"
                >
                    Skip intro
                </button>
            </motion.div>
        </div>
    );
}
