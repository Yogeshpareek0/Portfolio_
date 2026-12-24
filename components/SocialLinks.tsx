import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/portfolio";

const base =
  "flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-card text-muted transition hover:border-accent/60 hover:text-accent";

/** Renders only the links that exist in the site data. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label="Social links">
      {site.github ? (
        <li>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={base}>
            <Github className="h-[1.125rem] w-[1.125rem]" aria-hidden />
          </a>
        </li>
      ) : null}
      {site.linkedin ? (
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={base}>
            <Linkedin className="h-[1.125rem] w-[1.125rem]" aria-hidden />
          </a>
        </li>
      ) : null}
      <li>
        <a href={`mailto:${site.email}`} aria-label="Email" className={base}>
          <Mail className="h-[1.125rem] w-[1.125rem]" aria-hidden />
        </a>
      </li>
    </ul>
  );
}
