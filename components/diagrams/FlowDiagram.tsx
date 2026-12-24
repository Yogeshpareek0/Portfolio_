"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calculator,
  Code2,
  Database,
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
  calculator: Calculator,
  code: Code2,
  briefcase: Briefcase,
  rocket: Rocket,
};

type Orientation = "responsive" | "vertical";

function Connector({
  delay,
  bidirectional,
  orientation,
}: {
  delay: number;
  bidirectional: boolean;
  orientation: Orientation;
}) {
  const vertical = orientation === "vertical";
  const dot = `absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent animate-dropY ${
    vertical ? "" : "md:left-0 md:top-1/2 md:ml-0 md:-mt-[3px] md:animate-slideX"
  }`;
  return (
    <div
      aria-hidden
      className={`relative ml-9 h-6 w-px flex-none bg-line ${vertical ? "" : "md:ml-0 md:h-px md:w-8 md:self-center"}`}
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

/**
 * Chain of nodes with animated data dots. "responsive" runs horizontally from md
 * up; "vertical" always stacks, for use in the side column of a split card.
 */
export default function FlowDiagram({
  nodes,
  bidirectional = false,
  orientation = "responsive",
  label,
}: {
  nodes: FlowNode[];
  bidirectional?: boolean;
  orientation?: Orientation;
  label: string;
}) {
  const vertical = orientation === "vertical";
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex flex-col items-stretch ${vertical ? "" : "md:flex-row md:items-stretch"}`}
    >
      {nodes.map((n, i) => {
        const Icon = icons[n.icon];
        return (
          <Fragment key={n.label}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`flex min-w-0 items-center gap-3.5 rounded-lg border border-line bg-raised px-4 py-3 transition-colors hover:border-accent/50 ${
                vertical ? "" : "md:flex-1 md:flex-col md:items-start md:gap-3 md:py-4"
              }`}
            >
              <span className={`flex w-10 shrink-0 justify-center ${vertical ? "" : "md:w-auto"}`}>
                <Icon className="h-5 w-5 text-accent" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{n.label}</p>
                {n.sub ? <p className="mt-0.5 text-xs leading-snug text-muted">{n.sub}</p> : null}
              </div>
            </motion.div>
            {i < nodes.length - 1 ? (
              <Connector delay={i * 0.35} bidirectional={bidirectional} orientation={orientation} />
            ) : null}
          </Fragment>
        );
      })}
    </div>
  );
}
