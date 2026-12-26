"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Info, X } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import type { WorkCategory, WorkProject } from "@/utils/i18n";

type SelectedWorkSectionProps = {
  tag: string;
  title: string;
  description: string;
  demoNotice: string;
  filters: { id: WorkCategory; label: string }[];
  viewDetails: string;
  closeModal: string;
  highlightsLabel: string;
  capabilitiesLabel: string;
  modalCta: string;
  automationNodes?: [string, string, string];
  projects: WorkProject[];
};

const DEFAULT_AUTOMATION_NODES: [string, string, string] = ["RFP / PDF", "AI Extract", "Team Review"];

function ProjectMockup({
  type,
  automationNodes = DEFAULT_AUTOMATION_NODES,
}: {
  type: WorkProject["mockupType"];
  automationNodes?: [string, string, string];
}) {
  if (type === "legal") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-24 bg-white/80" />
          <div className="flex items-center gap-4">
            <div className="h-1.5 w-8 bg-white/25" />
            <div className="h-1.5 w-8 bg-white/25" />
            <div className="h-4 w-14 bg-[var(--brand-electric)]/85" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.4fr_1fr] items-center gap-6 pt-5">
          <div className="flex flex-col gap-3">
            <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]" />
            <div className="h-4 w-full bg-white/90" />
            <div className="h-4 w-4/5 bg-white/75" />
            <div className="mt-1 h-1.5 w-11/12 bg-white/20" />
            <div className="mt-3 flex gap-2.5">
              <div className="h-6 w-20 bg-[var(--brand-electric)]" />
              <div className="h-6 w-16 border border-white/25" />
            </div>
          </div>
          <div className="flex h-full flex-col justify-between border border-white/10 bg-white/[0.02] p-4">
            <div className="h-1.5 w-14 bg-white/30" />
            <div className="grid gap-2.5">
              <div className="h-5 border border-white/10 bg-white/[0.03]" />
              <div className="h-5 border border-white/10 bg-white/[0.03]" />
              <div className="h-5 border border-[var(--brand-violet-soft)]/50 bg-[var(--brand-violet)]/15" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "commerce") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-20 bg-white/80" />
          <div className="flex items-center gap-2.5">
            <div className="h-4 w-16 border border-white/15" />
            <div className="size-4 bg-[var(--brand-electric-bright)]" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3.5 pt-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between border p-2.5 ${
                idx === 1 ? "border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/[0.06]" : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div
                className={`flex-1 ${
                  idx === 0
                    ? "bg-[linear-gradient(155deg,rgba(37,99,235,0.28),rgba(7,11,24,0.8))]"
                    : idx === 1
                      ? "bg-[linear-gradient(155deg,rgba(124,58,237,0.34),rgba(7,11,24,0.8))]"
                      : "bg-white/[0.06]"
                }`}
              />
              <div className="mt-3 flex items-center justify-between">
                <div className="h-1.5 w-10 bg-white/55" />
                <div className="h-1.5 w-5 bg-[var(--brand-electric-bright)]/80" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "automation") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-28 bg-white/80" />
          <div className="h-1.5 w-14 bg-[var(--brand-violet-soft)]/80" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 pt-4">
          {[
            { label: automationNodes[0], accent: "border-white/15 bg-white/[0.02]" },
            { label: automationNodes[1], accent: "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/12" },
            { label: automationNodes[2], accent: "border-[var(--brand-electric-bright)]/55 bg-[var(--brand-electric)]/12" },
          ].map((node, i) => (
            <div key={node.label} className="contents">
              {i > 0 && <div className="h-px w-4 bg-white/25" />}
              <div className={`flex h-24 flex-col justify-between border p-3 ${node.accent}`}>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-white/85">
                  {node.label}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="h-1.5 w-full bg-white/20" />
                  <div className="h-1.5 w-2/3 bg-white/12" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
          <div className="h-2 w-24 bg-white/80" />
        </div>
        <div className="h-1.5 w-14 bg-white/20" />
      </div>
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-4 pt-5">
        <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3.5">
          {[0.82, 0.58, 0.9].map((w, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div
                className={`size-2 rounded-full ${
                  idx === 1 ? "bg-[var(--brand-violet-soft)]" : "bg-[var(--brand-electric-bright)]"
                }`}
              />
              <div style={{ width: `${w * 100}%` }} className="h-1.5 bg-white/25" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3.5">
          <div className="h-1.5 w-16 bg-white/30" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2, 3, 4, 5].map((cell) => (
              <div
                key={cell}
                className={`h-7 border ${
                  cell === 2
                    ? "border-[var(--brand-electric-bright)]/70 bg-[var(--brand-electric)]/25"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SelectedWorkSection({
  tag,
  title,
  description,
  demoNotice,
  filters,
  viewDetails,
  closeModal,
  highlightsLabel,
  capabilitiesLabel,
  modalCta,
  automationNodes = DEFAULT_AUTOMATION_NODES,
  projects,
}: SelectedWorkSectionProps) {
  const [filter, setFilter] = useState<WorkCategory>("all");
  const [selected, setSelected] = useState<WorkProject | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-14">
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
            <div className="flex flex-col gap-5">
              <BlurReveal as="div" className="flex items-center gap-3">
                <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                  06
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {tag}
                </p>
              </BlurReveal>
              <BlurReveal
                as="h2"
                words={title}
                delay={0.05}
                className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
              />
            </div>
            <BlurReveal
              as="p"
              delay={0.14}
              className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground lg:justify-self-end"
            >
              {description}
            </BlurReveal>
          </div>

          <div className="flex flex-col gap-5 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label={tag} className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`relative cursor-pointer pb-2.5 text-[length:var(--text-label)] font-medium uppercase tracking-[0.1em] transition-colors duration-200 ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="work-filter-underline"
                        aria-hidden="true"
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--brand-electric-bright)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[0.75rem] text-muted-foreground">
              <Info className="size-3.5 shrink-0 text-[var(--brand-violet-soft)]" strokeWidth={1.6} />
              <span>{demoNotice}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
          {visible.map((project, index) => {
            const isSolo = visible.length === 1;
            return (
              <BlurReveal
                key={project.id}
                as="article"
                delay={(index % 2) * 0.08}
                className={
                  isSolo
                    ? "group grid grid-cols-1 gap-8 md:col-span-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12"
                    : "group flex h-full flex-col gap-6"
                }
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`${viewDetails}: ${project.title}`}
                  className="block w-full cursor-pointer overflow-hidden border border-border text-left transition-colors duration-300 hover:border-[var(--brand-electric-bright)]/60 focus-visible:border-[var(--brand-electric-bright)] focus-visible:outline-none"
                >
                  <ProjectMockup type={project.mockupType} automationNodes={automationNodes} />
                </button>

                <div className="flex h-full flex-1 flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-violet-soft)]">
                      {project.badge}
                    </span>
                    <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                      {project.title}
                    </h3>
                    <p className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {project.stack.slice(0, 2).map((tech) => (
                        <span key={tech} className="text-[0.75rem] text-muted-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="btn-link group/btn cursor-pointer text-foreground"
                    >
                      <span>{viewDetails}</span>
                      <ArrowUpRight
                        className="size-4 text-[var(--brand-accent-ink)] transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(4,7,16,0.88)] p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-dark relative max-h-[90svh] w-full max-w-[46rem] overflow-y-auto border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                aria-label={closeModal}
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 flex size-10 cursor-pointer items-center justify-center border border-white/20 bg-[var(--brand-navy-deep)]/90 text-foreground transition-colors hover:border-white/60"
              >
                <X className="size-4" strokeWidth={1.7} />
              </button>

              <div className="border-b border-border">
                <ProjectMockup type={selected.mockupType} automationNodes={automationNodes} />
              </div>

              <div className="flex flex-col gap-7 p-6 lg:p-10">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-violet-soft)]">
                    {selected.badge}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {selected.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {selected.title}
                  </h3>
                  <p className="text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
                    {selected.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-8 border-t border-border pt-6 sm:grid-cols-[1.45fr_1fr]">
                  <div>
                    <p className="mb-4 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {highlightsLabel}
                    </p>
                    <ul className="flex flex-col gap-3">
                      {selected.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.55] text-foreground/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-[var(--brand-electric-bright)]"
                            strokeWidth={1.6}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-4 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {capabilitiesLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[0.75rem] text-foreground/88"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="btn-secondary"
                  >
                    {closeModal}
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setSelected(null)}
                    className="btn-primary"
                  >
                    <span>{modalCta}</span>
                    <ArrowUpRight className="size-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
