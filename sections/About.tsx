import { Braces, Code2, Gauge, GraduationCap, Plug, ShieldCheck, Table2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import FlowDiagram from "@/components/diagrams/FlowDiagram";
import {
  aboutHighlights,
  aboutSummary,
  careerFlow,
  dbTiles,
  stats,
  type DbTile,
} from "@/data/portfolio";

const dbIcons: Record<DbTile["icon"], LucideIcon> = {
  table: Table2,
  gauge: Gauge,
  shield: ShieldCheck,
  code: Code2,
  braces: Braces,
  plug: Plug,
};

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="about" title="Building reliable systems, from database to UI" />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal direction="left">
            <p className="text-base leading-relaxed text-muted sm:text-lg">{aboutSummary}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {aboutHighlights.map((h) => (
                <li
                  key={h.title}
                  className="card p-4 transition hover:-translate-y-1 hover:border-accent/50"
                >
                  <p className="text-sm font-semibold">{h.title}</p>
                  <p className="mt-1 text-xs text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} direction="scale" delay={i * 0.08}>
                <div className="card p-5 text-center transition hover:-translate-y-1 hover:shadow-glow">
                  <p className="gradient-text text-3xl font-extrabold">
                    <AnimatedCounter value={s.value} />
                  </p>
                  <p className="mt-1 text-xs text-muted sm:text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Career journey */}
        <Reveal className="mt-16">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">Career journey</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden /> MCA 2025 – 2027 alongside full-time work
              </span>
            </div>
            <div className="mt-6">
              <FlowDiagram
                nodes={careerFlow}
                label="Career journey: B.Com and M.Com, accounts and operations, Sivneri System internship, India Result, Load Infotech"
              />
            </div>
          </div>
        </Reveal>

        {/* SQL Server expertise */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-lg font-bold">SQL Server expertise</h3>
          </Reveal>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dbTiles.map((t, i) => {
              const Icon = dbIcons[t.icon];
              return (
                <li key={t.title}>
                  <Reveal delay={(i % 3) * 0.08} className="h-full">
                    <div className="card group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent2/15 text-accent transition group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <p className="mt-4 font-semibold">{t.title}</p>
                      <p className="mt-1 text-sm text-muted">{t.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
