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
          title="Technical skills"
          description="How my stack fits together, and the tools I use in each layer."
        />

        <Reveal>
          <div className="card split lg:grid-cols-[1fr_1.7fr]">
            <div className="flex flex-col justify-center">
              <h3 className="mb-6 text-lg font-semibold tracking-tight">How a request flows through my stack</h3>
              <FlowDiagram
                nodes={architectureFlow}
                bidirectional
                orientation="vertical"
                label="Stack: Angular front-end calls an ASP.NET Core API, which uses Dapper ORM to reach SQL Server"
              />
              <p className="mt-6 flex items-center gap-2 text-sm text-muted">
                <Radio className="h-4 w-4 shrink-0 text-accent" aria-hidden /> Real-time layer: WebSocket
              </p>
            </div>

            <div className="flex flex-col justify-between divide-y divide-line !py-2 sm:!py-3">
              {skillCategories.map((cat) => {
                const Icon = icons[cat.icon];
                return (
                  <article
                    key={cat.title}
                    className="grid flex-1 content-center items-center gap-3 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                      <h3 className="font-semibold">{cat.title}</h3>
                    </div>
                    <StaggerChips items={cat.skills} label={`${cat.title} skills`} />
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
