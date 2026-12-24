import { Braces, Code2, Database, Gauge, GraduationCap, Plug, ShieldCheck, Table2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import FlowDiagram from "@/components/diagrams/FlowDiagram";
import {
  aboutCurrent,
  aboutHighlights,
  aboutSummary,
  careerFlow,
  dbIntro,
  dbTiles,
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
      <div className="container-x space-y-6">
        <SectionHeading id="about-title" title="Building reliable systems, from database to UI" />

        <Reveal>
          <div className="card split lg:grid-cols-[1.35fr_1fr]">
            <div className="flex flex-col justify-center gap-5">
              <p className="max-w-[70ch] text-lg leading-relaxed">{aboutSummary}</p>
              <p className="max-w-[70ch] leading-relaxed text-muted">{aboutCurrent}</p>
            </div>
            <ul className="divide-y divide-line !py-3 sm:!py-4">
              {aboutHighlights.map((h) => (
                <li key={h.title} className="py-4">
                  <p className="font-display font-semibold">{h.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* SQL Server expertise */}
        <Reveal>
          <div className="card split lg:grid-cols-[1fr_1.8fr]">
            <div>
              <span className="icon-tile">
                <Database className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">SQL Server expertise</h3>
              <p className="mt-3 leading-relaxed text-muted">{dbIntro}</p>
            </div>
            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {dbTiles.map((t) => {
                const Icon = dbIcons[t.icon];
                return (
                  <li key={t.title} className="flex gap-3.5">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <div className="min-w-0">
                      <p className="font-semibold">{t.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{t.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        {/* Career journey */}
        <Reveal>
          <div className="card split lg:grid-cols-[1fr_2.6fr]">
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-semibold tracking-tight">Career journey</h3>
              <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                MCA 2025 – 2027 alongside full-time work
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <FlowDiagram
                nodes={careerFlow}
                label="Career journey: accounts and operations, Sivneri System internship, India Result, Load Infotech"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
