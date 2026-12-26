"use client";

import { useEffect, useState } from "react";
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
  projects: WorkProject[];
};

function ProjectMockup({ type }: { type: WorkProject["mockupType"] }) {
  if (type === "legal") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-border bg-[radial-gradient(120%_95%_at_18%_10%,color-mix(in_srgb,var(--brand-electric)_24%,transparent),var(--deep)_68%)] p-5"
      >
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="h-2 w-24 bg-foreground/75" />
          <div className="flex gap-3">
            <div className="h-1.5 w-8 bg-foreground/25" />
            <div className="h-1.5 w-8 bg-foreground/25" />
            <div className="h-1.5 w-10 bg-[var(--brand-electric-bright)]/70" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.35fr_1fr] items-center gap-5 pt-4">
          <div className="flex flex-col gap-2.5">
            <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]/80" />
            <div className="h-4 w-full bg-foreground/90" />
            <div className="h-4 w-4/5 bg-foreground/75" />
            <div className="mt-1 h-2 w-11/12 bg-foreground/22" />
            <div className="mt-3 flex gap-2">
              <div className="h-6 w-20 bg-[var(--brand-electric)]/90" />
              <div className="h-6 w-16 border border-foreground/30" />
            </div>
          </div>
          <div className="flex h-full flex-col justify-between border border-border bg-background/55 p-3.5">
            <div className="h-1.5 w-14 bg-foreground/30" />
            <div className="grid gap-2">
              <div className="h-5 border border-border bg-foreground/5" />
              <div className="h-5 border border-border bg-foreground/5" />
              <div className="h-5 border border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/14" />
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
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-border bg-[radial-gradient(120%_95%_at_82%_12%,color-mix(in_srgb,var(--brand-violet)_26%,transparent),var(--deep)_68%)] p-5"
      >
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="h-2 w-20 bg-foreground/75" />
          <div className="flex items-center gap-2">
            <div className="h-4 w-16 border border-border" />
            <div className="size-4 bg-[var(--brand-electric-bright)]/70" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3 pt-4">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="flex flex-col justify-between border border-border bg-background/60 p-2.5">
              <div
                className={`flex-1 ${
                  idx === 0
                    ? "bg-[linear-gradient(145deg,rgba(37,99,235,0.28),rgba(7,11,24,0.8))]"
                    : idx === 1
                      ? "bg-[linear-gradient(145deg,rgba(124,58,237,0.34),rgba(7,11,24,0.8))]"
                      : "bg-[linear-gradient(145deg,rgba(244,246,251,0.14),rgba(7,11,24,0.8))]"
                }`}
              />
              <div className="mt-2.5 flex items-center justify-between">
                <div className="h-1.5 w-10 bg-foreground/55" />
                <div className="h-1.5 w-5 bg-[var(--brand-electric-bright)]/65" />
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
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-border bg-[radial-gradient(120%_100%_at_50%_20%,color-mix(in_srgb,var(--brand-electric)_24%,transparent),color-mix(in_srgb,var(--brand-violet)_14%,transparent)_50%,var(--deep)_80%)] p-5"
      >
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="h-2 w-28 bg-foreground/75" />
          <div className="h-2 w-12 bg-[var(--brand-violet-soft)]/70" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 pt-3">
          {[
            { label: "RFP / PDF", accent: "border-foreground/25" },
            { label: "AI Extract", accent: "border-[var(--brand-violet-soft)]/60 bg-[var(--brand-violet)]/14" },
            { label: "Team Review", accent: "border-[var(--brand-electric-bright)]/55 bg-[var(--brand-electric)]/12" },
          ].map((node, i) => (
            <div key={node.label} className="contents">
              {i > 0 && <div className="h-px w-4 bg-gradient-to-r from-[var(--brand-electric-bright)] to-[var(--brand-violet-soft)]" />}
              <div className={`flex h-20 flex-col justify-between border p-2.5 ${node.accent}`}>
                <span className="text-[10px] uppercase tracking-[0.08em] text-foreground/80">
                  {node.label}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="h-1.5 w-full bg-foreground/20" />
                  <div className="h-1.5 w-2/3 bg-foreground/15" />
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
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-border bg-[radial-gradient(120%_95%_at_25%_85%,color-mix(in_srgb,var(--brand-electric)_22%,transparent),var(--deep)_68%)] p-5"
    >
      <div className="flex items-center justify-between border-b border-border/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="size-2.5 rounded-full bg-[var(--brand-electric-bright)]" />
          <div className="h-2 w-24 bg-foreground/75" />
        </div>
        <div className="h-1.5 w-14 bg-foreground/25" />
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-3 pt-4">
        <div className="flex flex-col justify-between border border-border bg-background/60 p-3">
          {[0.8, 0.55, 0.9].map((w, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div className={`size-2 rounded-full ${idx === 1 ? "bg-[var(--brand-violet-soft)]" : "bg-[var(--brand-electric-bright)]"}`} />
              <div style={{ width: `${w * 100}%` }} className="h-2 bg-foreground/25" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between border border-border bg-background/60 p-3">
          <div className="h-1.5 w-16 bg-foreground/30" />
          <div className="grid grid-cols-3 gap-1.5 pt-2">
            {[0, 1, 2, 3, 4, 5].map((cell) => (
              <div
                key={cell}
                className={`h-6 border ${
                  cell === 2
                    ? "border-[var(--brand-electric-bright)]/70 bg-[var(--brand-electric)]/25"
                    : "border-border bg-foreground/5"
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
  projects,
}: SelectedWorkSectionProps) {
  const [filter, setFilter] = useState<WorkCategory>("all");
  const [selected, setSelected] = useState<WorkProject | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8 lg:gap-10">
        <div className="kit-card flex flex-col gap-6 p-6 lg:p-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4">
              <BlurReveal
                as="p"
                className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-electric-bright)]"
              >
                {tag}
              </BlurReveal>
              <BlurReveal
                as="h2"
                words={title}
                delay={0.05}
                className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-normal"
              />
            </div>
            <BlurReveal
              as="p"
              delay={0.14}
              className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label={tag} className="flex flex-wrap gap-2">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`cursor-pointer border px-3.5 py-2 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
                      active
                        ? "border-[var(--brand-electric-bright)] bg-[var(--brand-electric)] text-[var(--brand-cloud)]"
                        : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[length:var(--text-label)] text-muted-foreground">
              <Info className="size-3.5 shrink-0 text-[var(--brand-violet-soft)]" strokeWidth={1.6} />
              <span>{demoNotice}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {visible.map((project, index) => (
            <BlurReveal
              key={project.id}
              as="article"
              delay={(index % 2) * 0.08}
              className="kit-card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-[var(--brand-electric-bright)]/55"
            >
              <ProjectMockup type={project.mockupType} />

              <div className="flex flex-1 flex-col gap-5 p-6 lg:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[var(--brand-violet)]/45 bg-[var(--brand-violet)]/14 px-2.5 py-1 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-[var(--brand-violet-soft)]">
                    {project.badge}
                  </span>
                  <span className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-muted-foreground">
                    {project.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="text-[length:var(--text-label)] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="btn-link inline-flex cursor-pointer items-center gap-1.5 text-[length:var(--text-small)] font-medium text-foreground"
                  >
                    <span>{viewDetails}</span>
                    <ArrowUpRight className="size-4 text-[var(--brand-electric-bright)]" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </BlurReveal>
          ))}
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
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[color-mix(in_srgb,var(--deep)_86%,transparent)] p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-[44rem] overflow-y-auto border border-border bg-background text-foreground shadow-2xl"
            >
              <button
                type="button"
                aria-label={closeModal}
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 flex size-9 cursor-pointer items-center justify-center border border-border bg-background/85 text-foreground transition-colors hover:border-foreground"
              >
                <X className="size-4" strokeWidth={1.7} />
              </button>

              <ProjectMockup type={selected.mockupType} />

              <div className="flex flex-col gap-6 p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-[var(--brand-violet)]/45 bg-[var(--brand-violet)]/14 px-2.5 py-1 text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] text-[var(--brand-violet-soft)]">
                    {selected.badge}
                  </span>
                  <span className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-muted-foreground">
                    {selected.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {selected.title}
                  </h3>
                  <p className="text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                    {selected.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-border pt-5 sm:grid-cols-[1.4fr_1fr]">
                  <div>
                    <p className="mb-3 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {highlightsLabel}
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {selected.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-[length:var(--text-small)] text-foreground/90">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--brand-electric-bright)]" strokeWidth={1.6} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-3 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {capabilitiesLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-border bg-[color-mix(in_srgb,var(--deep)_65%,transparent)] px-2.5 py-1 text-[length:var(--text-label)] text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="btn-secondary"
                  >
                    {closeModal}
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelected(null)}
                    className="btn-primary"
                  >
                    <span>{modalCta}</span>
                    <ArrowUpRight className="size-4" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
