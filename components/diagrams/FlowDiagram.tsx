"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calculator,
  Code2,
  Database,
  GraduationCap,
  Monitor,
  Plug,
  Radio,
  Rocket,
  Server,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FlowIcon, FlowNode } from "@/data/portfolio";

const icons: Record<FlowIcon, LucideIcon> = {
  monitor: Monitor,
  server: Server,
  plug: Plug,
  database: Database,
  radio: Radio,
  user: User,
  users: Users,
  graduation: GraduationCap,
  calculator: Calculator,
  code: Code2,
  briefcase: Briefcase,
  rocket: Rocket,
};

function Connector({ delay, bidirectional }: { delay: number; bidirectional: boolean }) {
  const dot =
    "absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent2 shadow-[0_0_8px_rgb(var(--accent2))] animate-dropY md:left-0 md:top-1/2 md:ml-0 md:-mt-[3px] md:animate-slideX";
  return (
    <div
      aria-hidden
      className="relative mx-auto h-8 w-px flex-none bg-gradient-to-b from-line via-accent/50 to-line md:mx-0 md:h-px md:w-12 md:bg-gradient-to-r"
    >
      <span className={dot} style={{ animationDelay: `${delay}s` }} />
      {bidirectional ? (
        <span
          className={dot}
          style={{ animationDelay: `${delay + 0.9}s`, animationDirection: "reverse" }}
        />
      ) : null}
    </div>
  );
}

/** Horizontal (desktop) / vertical (mobile) chain of nodes with animated data dots. */
export default function FlowDiagram({
  nodes,
  bidirectional = false,
  label,
}: {
  nodes: FlowNode[];
  bidirectional?: boolean;
  label: string;
}) {
  return (
    <div role="img" aria-label={label} className="flex flex-col items-stretch md:flex-row md:items-center">
      {nodes.map((n, i) => {
        const Icon = icons[n.icon];
        return (
          <Fragment key={n.label}>
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 flex-1 rounded-xl border border-line bg-bg/60 px-3 py-3 text-center transition hover:border-accent/60 hover:shadow-glow"
            >
              <Icon className="mx-auto h-5 w-5 text-accent" aria-hidden />
              <p className="mt-1.5 text-xs font-semibold sm:text-sm">{n.label}</p>
              {n.sub ? <p className="mt-0.5 text-[11px] leading-tight text-muted">{n.sub}</p> : null}
            </motion.div>
            {i < nodes.length - 1 ? (
              <Connector delay={i * 0.35} bidirectional={bidirectional} />
            ) : null}
          </Fragment>
        );
      })}
    </div>
  );
}
