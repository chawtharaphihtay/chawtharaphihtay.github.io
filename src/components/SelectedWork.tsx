"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/content/data";
import { ProjectArt } from "./ProjectArt";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const headingId = `${project.id}-heading`;
  const panelId = `${project.id}-panel`;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal>
      <div id={project.id} className="border-t border-line py-10 sm:py-12">
        <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          id={headingId}
          aria-expanded={open}
          aria-controls={panelId}
          className="group grid w-full grid-cols-1 items-baseline gap-4 text-left sm:grid-cols-12 sm:gap-6"
        >
          <span className="font-mono text-sm text-ink-soft sm:col-span-1">
            {num}
          </span>

          <span className="font-display text-2xl sm:text-3xl md:text-4xl tracking-tight sm:col-span-6 group-hover:text-accent transition-colors">
            {project.name}
          </span>

          <span className="font-mono text-xs uppercase tracking-wide text-ink-soft sm:col-span-3">
            {project.tech.slice(0, 3).join(" · ")}
          </span>

          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide sm:col-span-2 sm:justify-end">
            {open ? "Close" : "Read case"}
            <ArrowUpRight
              size={14}
              className={`transition-transform ${open ? "rotate-[135deg]" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`}
            />
          </span>
        </button>
        </h3>

        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
          aria-hidden={!open}
          inert={!open}
          initial={false}
          animate={{
            height: open ? "auto" : 0,
            opacity: open ? 1 : 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-12 sm:pt-10">
            <div className="sm:col-span-1" />
            <div className="sm:col-span-6">
              <ProjectArt variant={project.mock} />
            </div>
            <div className="sm:col-span-5 flex flex-col gap-5">
              <p className="text-sm text-ink-soft leading-relaxed">
                {project.description}
              </p>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-accent mb-1">
                  Problem
                </p>
                <p className="text-sm leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-accent mb-1">
                  Solution
                </p>
                <p className="text-sm leading-relaxed">{project.solution}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-accent mb-1">
                  Outcome
                </p>
                <p className="text-sm leading-relaxed">{project.outcome}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] uppercase tracking-wide border border-line rounded-full px-3 py-1 text-ink-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-1">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-accent hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-edit">
        <SectionHeading
          eyebrow="Selected Work"
          title="Selected web and mobile work."
          description="A selection of projects, the problems they address, and the implementation decisions behind them."
        />
        <div className="mt-14 border-b border-line">
          {projects.map((project, i) => (
            <ProjectRow project={project} index={i} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
