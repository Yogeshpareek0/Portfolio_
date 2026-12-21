import { Database, Layers, LayoutTemplate, Radio, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StaggerChips from "@/components/StaggerChips";
import FlowDiagram from "@/components/diagrams/FlowDiagram";
import { architectureFlow, skillCategories, type SkillCategory } from "@/data/portfolio";

const icons: Record<SkillCategory["icon"], LucideIcon> = {
  database: Database,
  server: Server,
  layout: LayoutTemplate,
  radio: Radio,
  wrench: Wrench,
  layers: Layers,
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          eyebrow="skills"
          title="Technical skills"
          description="How my stack fits together, and the tools I use in each layer."
        />

        <Reveal>
          <div className="card mb-8 p-6 sm:p-8">
            <p className="font-mono text-xs text-accent">How a request flows through my stack</p>
            <div className="mt-5">
              <FlowDiagram
                nodes={architectureFlow}
                bidirectional
                label="Stack: Angular front-end calls an ASP.NET Core API, which uses Dapper ORM to reach SQL Server"
              />
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent2/10 px-3 py-1 text-xs font-medium text-accent2">
              <Radio className="h-3.5 w-3.5" aria-hidden /> Real-time layer: WebSocket
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.icon];
            return (
              <Reveal key={cat.title} delay={(i % 3) * 0.08} direction={i % 2 ? "scale" : "up"} className="h-full">
                <article className="card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent2/15 text-accent transition group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-lg font-semibold">{cat.title}</h3>
                  </div>
                  <StaggerChips items={cat.skills} label={`${cat.title} skills`} className="mt-5" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
