"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Info, X } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import type { WorkCategory, WorkProject } from "@/utils/i18n";

type SelectedWorkSectionProps = {
  tag: string;
  title: string;
  description: string;
  demoNotice: string;
  filters: { id: WorkCategory; label: string }[];
  viewDetails: string;
  closeModal: string;
  challengeLabel?: string;
  approachLabel?: string;
  highlightsLabel: string;
  capabilitiesLabel: string;
  modalDisclaimer?: string;
  modalCta: string;
  automationNodes?: [string, string, string];
  projects: WorkProject[];
};

function ProjectPlate({
  project,
  isModal = false,
  isSolo = false,
}: {
  project: WorkProject;
  isModal?: boolean;
  isSolo?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--brand-navy-deep)] ${
        isModal
          ? "aspect-[16/9]"
          : isSolo
            ? "aspect-[16/10] lg:h-full lg:aspect-auto"
            : "aspect-[16/10]"
      }`}
    >
      <Media
        src={project.image}
        alt={project.imageAlt}
        loading={isModal ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${
          isModal
            ? ""
            : "transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
        }`}
      />

      {/* Editorial dark scrim to harmonize photography with Midnight Navy surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-navy-deep)_42%,transparent)_0%,transparent_42%,color-mix(in_srgb,var(--brand-navy-deep)_78%,transparent)_100%)]"
      />

      {!isModal && (
        <>
          <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 border border-white/15 bg-[var(--brand-navy-deep)]/80 px-3 py-1.5 backdrop-blur-sm">
              <span className="text-[0.6875rem] font-medium tabular-nums tracking-[0.12em] text-[var(--brand-electric-bright)]">
                {project.number}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/20" />
              <span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-cloud)]/90">
                {project.categoryLabel}
              </span>
            </div>

            <span className="border border-[var(--brand-violet-soft)]/45 bg-[var(--brand-navy-deep)]/80 px-2.5 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-cloud)] backdrop-blur-sm">
              {project.badge}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[var(--brand-cloud)]/85">
              {project.sector}
            </span>
            <span className="flex size-8 items-center justify-center border border-white/20 bg-[var(--brand-navy-deep)]/75 text-[var(--brand-cloud)] backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--brand-electric-bright)] group-hover:bg-[var(--brand-electric)]">
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </span>
          </div>
        </>
      )}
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
  challengeLabel = "The challenge",
  approachLabel = "Our approach",
  highlightsLabel,
  capabilitiesLabel,
  modalDisclaimer,
  modalCta,
  projects,
}: SelectedWorkSectionProps) {
  const [filter, setFilter] = useState<WorkCategory>("all");
  const [selected, setSelected] = useState<WorkProject | null>(null);

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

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
      className="surface-dark relative overflow-x-clip border-t border-border py-[var(--section-space)]"
    >
      {/* Subtle electric blue / violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_44%_34%_at_82%_14%,color-mix(in_srgb,var(--brand-violet)_10%,transparent)_0%,transparent_72%),radial-gradient(ellipse_42%_34%_at_16%_86%,color-mix(in_srgb,var(--brand-electric)_9%,transparent)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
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
            <div
              role="tablist"
              aria-label={tag}
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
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
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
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

            <div className="flex items-start gap-2 text-[0.75rem] leading-[1.5] text-muted-foreground sm:items-center">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-[var(--brand-violet-soft)] sm:mt-0"
                strokeWidth={1.6}
              />
              <span>{demoNotice}</span>
            </div>
          </div>
        </div>

        {/* 2x2 Architectural Case Study Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {visible.map((project, index) => {
            const isSolo = visible.length === 1;
            const accentViolet = index === 1 || index === 2;
            const accentRule = accentViolet
              ? "bg-[var(--brand-violet-soft)]"
              : "bg-[var(--brand-electric-bright)]";
            const accentInk = accentViolet
              ? "text-[var(--brand-violet-ink)]"
              : "text-[var(--brand-accent-ink)]";

            return (
              <BlurReveal
                key={project.id}
                as="article"
                delay={(index % 2) * 0.08}
                className={`group relative flex h-full flex-col border border-white/12 bg-[var(--brand-navy-surface)] transition-[border-color,box-shadow] duration-300 hover:border-white/25 hover:shadow-[0_24px_60px_-34px_rgba(37,99,235,0.42)] ${
                  isSolo
                    ? "md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${accentRule}`}
                />

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`${viewDetails}: ${project.title}`}
                  className={`block w-full cursor-pointer overflow-hidden border-b border-border text-left focus-visible:outline-none ${
                    isSolo ? "lg:h-full lg:border-b-0 lg:border-r" : ""
                  }`}
                >
                  <ProjectPlate project={project} isSolo={isSolo} />
                </button>

                <div className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="cursor-pointer text-left transition-colors duration-200 hover:text-[var(--brand-electric-bright)] focus-visible:outline-none"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>

                  {/* Structured case-study approach snippet */}
                  <div
                    className={`border-l-2 pl-4 ${
                      accentViolet
                        ? "border-[var(--brand-violet-soft)]/50"
                        : "border-[var(--brand-electric-bright)]/50"
                    }`}
                  >
                    <p className="mb-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {approachLabel}
                    </p>
                    <p className="text-[length:var(--text-small)] leading-[1.58] text-foreground/82">
                      {project.approach}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[0.6875rem] tracking-[0.02em] text-foreground/78"
                        >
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
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 ${accentInk}`}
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

      {/* Full Case Study Detail Modal */}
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
              className="surface-dark relative max-h-[90svh] w-full max-w-[50rem] overflow-y-auto border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                aria-label={closeModal}
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-20 flex size-10 cursor-pointer items-center justify-center border border-white/25 bg-[var(--brand-navy-deep)]/90 text-foreground backdrop-blur-sm transition-colors hover:border-white/70"
              >
                <X className="size-4" strokeWidth={1.7} />
              </button>

              <div className="border-b border-border">
                <ProjectPlate project={selected} isModal />
              </div>

              <div className="flex flex-col gap-7 p-6 lg:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/15 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-violet-soft)]">
                    {selected.badge}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {selected.sector} · {selected.categoryLabel}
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

                <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-2.5 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                      {challengeLabel}
                    </p>
                    <p className="text-[length:var(--text-small)] leading-[1.65] text-foreground/86">
                      {selected.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2.5 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--brand-violet-soft)]">
                      {approachLabel}
                    </p>
                    <p className="text-[length:var(--text-small)] leading-[1.65] text-foreground/86">
                      {selected.approach}
                    </p>
                  </div>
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
                            aria-hidden="true"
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

                {modalDisclaimer && (
                  <p className="border-t border-border pt-4 text-[0.75rem] text-muted-foreground">
                    {modalDisclaimer}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="btn-secondary"
                  >
                    {closeModal}
                  </button>
                  <Link
                    to={`/contact?service=${encodeURIComponent(selected.serviceQuery)}`}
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
