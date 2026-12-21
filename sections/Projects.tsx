import { ExternalLink, Github, Sparkles } from "lucide-react";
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
      <figure className="rounded-2xl border border-line bg-bg/50 p-4 sm:p-5">
        <figcaption className="mb-4 text-center font-mono text-xs text-accent">Live chat flow</figcaption>
        <FlowDiagram
          nodes={chatFlow}
          bidirectional
          label="Real-time chat: Jawa dealer and customer exchange messages through an ASP.NET Core WebSocket server"
        />
      </figure>
    );
  }
  return (
    <figure className="rounded-2xl border border-line bg-bg/50 p-4 sm:p-5">
      <figcaption className="mb-4 text-center font-mono text-xs text-accent">API data flow</figcaption>
      <FlowDiagram
        nodes={apiFlow}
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
          eyebrow="projects"
          title="Featured projects"
          description="Real systems built at Load Infotech and used by real businesses."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.name}
              direction={i === 0 ? "up" : i === 1 ? "left" : "right"}
              delay={i === 0 ? 0 : 0.1}
              className={`h-full ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <article
                className={`card group h-full gap-8 p-6 transition duration-300 hover:border-accent/50 hover:shadow-glow sm:p-8 ${
                  i === 0 ? "grid lg:grid-cols-2 lg:items-center" : "flex flex-col"
                }`}
              >
                <div className="flex flex-col">
                  <p className="font-mono text-xs text-accent">{p.company}</p>
                  <h3 className="mt-1 text-xl font-bold sm:text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-fg/80">{p.tagline}</p>

                  <ul className="mt-5 space-y-2 text-sm text-muted">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-sm text-muted">
                    <span className="font-semibold text-fg">My part: </span>
                    {p.contribution}
                  </p>

                  <StaggerChips items={p.tech} label="Technologies used" className="mt-5" />

                  {p.liveUrl || p.githubUrl ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary !py-2"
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
                          className="btn-ghost !py-2"
                          aria-label={`View source for ${p.name} on GitHub (opens in a new tab)`}
                        >
                          <Github className="h-4 w-4" aria-hidden /> Code
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                <ProjectDiagram type={p.diagram} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
