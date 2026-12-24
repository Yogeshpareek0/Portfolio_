import { Check, ExternalLink, Github } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StaggerChips from "@/components/StaggerChips";
import FlowDiagram from "@/components/diagrams/FlowDiagram";
import GromaxHierarchy from "@/components/diagrams/GromaxHierarchy";
import { apiFlow, chatFlow, projects, type Project } from "@/data/portfolio";

function ProjectDiagram({ type }: { type: Project["diagram"] }) {
  if (type === "hierarchy") return <GromaxHierarchy />;
  if (type === "chat") {
    return (
      <figure>
        <figcaption className="mb-6 font-display font-semibold">Live chat flow</figcaption>
        <FlowDiagram
          nodes={chatFlow}
          bidirectional
          orientation="vertical"
          label="Real-time chat: Jawa dealer and customer exchange messages through an ASP.NET Core WebSocket server"
        />
      </figure>
    );
  }
  return (
    <figure>
      <figcaption className="mb-6 font-display font-semibold">API data flow</figcaption>
      <FlowDiagram
        nodes={apiFlow}
        orientation="vertical"
        label="ABRSM: client calls an ASP.NET Core Web API, which uses Dapper to read and write SQL Server"
      />
    </figure>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          title="Featured projects"
          description="Real systems built at Load Infotech and used by real businesses."
        />

        <div className="space-y-6">
          {projects.map((p) => (
            <Reveal key={p.name}>
              <article className="card card-hover split overflow-hidden lg:grid-cols-[1.15fr_1fr]">
                <div className="flex flex-col justify-center">
                  <p className="label">{p.company}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{p.name}</h3>
                  <p className="mt-2 text-muted">{p.tagline}</p>

                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 leading-relaxed text-muted">
                    <span className="font-semibold text-fg">My part: </span>
                    {p.contribution}
                  </p>

                  <StaggerChips items={p.tech} label="Technologies used" className="mt-6" />

                  {p.liveUrl || p.githubUrl ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          aria-label={`Open live site for ${p.name} (opens in a new tab)`}
                        >
                          Live demo <ExternalLink className="h-4 w-4" aria-hidden />
                        </a>
                      ) : null}
                      {p.githubUrl ? (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost"
                          aria-label={`View source for ${p.name} on GitHub (opens in a new tab)`}
                        >
                          <Github className="h-4 w-4" aria-hidden /> Code
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col justify-center bg-bg/40">
                  <ProjectDiagram type={p.diagram} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
