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
        <SectionHeading id="education-title" title="Education & strengths" />

        <Reveal>
          <div className="card split lg:grid-cols-[1fr_1.5fr]">
            <div className="space-y-8">
              {education.map((e) => (
                <article key={e.degree} className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="icon-tile">
                      <GraduationCap className="h-5 w-5" aria-hidden />
                    </span>
                    {e.status ? (
                      <span className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                        {e.status}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-6 text-4xl font-semibold tracking-tight">{e.degree}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{e.institution}</p>
                  <p className="mt-6 font-mono text-sm lg:mt-auto lg:pt-6">{e.year}</p>
                </article>
              ))}
            </div>

            <ul className="divide-y divide-line !py-3" aria-label="Key strengths">
              {strengths.map((s) => {
                const Icon = strengthIcons[s.icon];
                return (
                  <li key={s.title} className="flex items-center gap-4 py-4">
                    <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <div className="grid min-w-0 flex-1 gap-0.5 sm:grid-cols-2 sm:items-center sm:gap-4">
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-muted">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
