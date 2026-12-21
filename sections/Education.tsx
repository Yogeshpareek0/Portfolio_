import { Brain, Database, GraduationCap, Layers, Rocket, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education, strengths, type Strength } from "@/data/portfolio";

const strengthIcons: Record<Strength["icon"], LucideIcon> = {
  database: Database,
  rocket: Rocket,
  layers: Layers,
  trending: TrendingUp,
  brain: Brain,
};

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHeading id="education-title" eyebrow="education" title="Education & strengths" />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ol className="relative space-y-5 border-l border-line pl-8">
            {education.map((e, i) => (
              <li key={e.degree} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[2.85rem] top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg text-accent2 shadow-soft"
                >
                  <GraduationCap className="h-4 w-4" />
                </span>
                <Reveal direction="left" delay={i * 0.07}>
                  <article className="card p-5 transition hover:border-accent/50 hover:shadow-glow">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-lg font-bold">{e.degree}</h3>
                      <span className="font-mono text-sm text-muted">{e.year}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{e.institution}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.status ? (
                        <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                          {e.status}
                        </span>
                      ) : null}
                      {e.score ? <span className="chip">Score: {e.score}</span> : null}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <ul className="grid gap-4 self-start sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="Key strengths">
            {strengths.map((s, i) => {
              const Icon = strengthIcons[s.icon];
              return (
                <li key={s.title}>
                  <Reveal direction="scale" delay={i * 0.08} className="h-full">
                    <div className="card group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent2/15 text-accent transition group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <p className="mt-3 font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm text-muted">{s.text}</p>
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
