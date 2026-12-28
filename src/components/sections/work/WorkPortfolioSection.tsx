"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Info, X } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import type { PortfolioCategory, PortfolioProject } from "@/utils/workContent";

type WorkPortfolioSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  transparencyTitle: string;
  transparencyBody: string;
  filters: { id: PortfolioCategory; label: string }[];
  viewDetails: string;
  closeModal: string;
  contextLabel: string;
  approachLabel: string;
  highlightsLabel: string;
  capabilitiesLabel: string;
  modalDisclaimer: string;
  modalCta: string;
  projects: PortfolioProject[];
};

export default function WorkPortfolioSection({
  number,
  tag,
  title,
  description,
  transparencyTitle,
  transparencyBody,
  filters,
  viewDetails,
  closeModal,
  contextLabel,
  approachLabel,
  highlightsLabel,
  capabilitiesLabel,
  modalDisclaimer,
  modalCta,
  projects,
}: WorkPortfolioSectionProps) {
  const [filter, setFilter] = useState<PortfolioCategory>("all");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const visible =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);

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
      id="concepts"
      data-drift="model"
      aria-label={tag}
      className="surface-light relative scroll-mt-24 py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-14">
        <div className="flex flex-col gap-9">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
            <div className="flex flex-col gap-5">
              <BlurReveal as="div" className="flex items-center gap-3">
                <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                  {number}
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

          {/* Explicit demonstration-project transparency notice */}
          <div className="flex flex-col gap-2 border border-[var(--brand-violet)]/30 bg-[var(--brand-violet)]/[0.05] px-5 py-4 sm:flex-row sm:items-start sm:gap-3.5">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[var(--brand-violet-ink)]"
              strokeWidth={1.7}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
              <span className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--brand-violet-ink)]">
                {transparencyTitle}:
              </span>
              <span className="text-[length:var(--text-small)] leading-[1.55] text-foreground/85">
                {transparencyBody}
              </span>
            </div>
          </div>

          {/* Category filter rail */}
          <div className="border-b border-border">
            <div
              role="tablist"
              aria-label={tag}
              className="flex flex-wrap items-center gap-x-7 gap-y-2"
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
                    className={`relative cursor-pointer pb-3.5 text-[length:var(--text-label)] font-medium uppercase tracking-[0.1em] transition-colors duration-200 ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="work-page-filter-underline"
                        aria-hidden="true"
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--brand-electric)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Premium 2-column project grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
          {visible.map((project, index) => (
            <BlurReveal
              key={project.id}
              as="article"
              delay={(index % 2) * 0.08}
              className="group flex h-full flex-col gap-5 border-b border-border pb-8"
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`${viewDetails}: ${project.title}`}
                className="relative block w-full cursor-pointer overflow-hidden border border-border bg-[var(--brand-navy-deep)] text-left transition-colors duration-300 hover:border-[var(--brand-electric)] focus-visible:border-[var(--brand-electric)] focus-visible:outline-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--brand-navy-deep)]">
                  <Media
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-navy-deep)_42%,transparent)_0%,transparent_42%,color-mix(in_srgb,var(--brand-navy-deep)_68%,transparent)_100%)]"
                  />
                </div>
                <span className="absolute left-3.5 top-3.5 border border-[var(--brand-violet-soft)]/50 bg-[var(--brand-navy-deep)]/85 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-cloud)] backdrop-blur-sm">
                  {project.badge}
                </span>
              </button>

              <div className="flex flex-1 flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[0.6875rem] font-medium tabular-nums tracking-[0.12em] text-[var(--brand-accent-ink)]">
                      {project.number}
                    </span>
                    <span aria-hidden="true" className="h-3 w-px bg-border" />
                    <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-[var(--brand-violet-ink)]">
                      {project.sectorLabel}
                    </span>
                  </div>
                  <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                  {project.title}
                </h3>

                <p className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.64] text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-3">
                  <div className="flex flex-wrap gap-2">
                    {project.capabilities.slice(0, 3).map((cap) => (
                      <span
                        key={cap}
                        className="border border-border bg-white px-2.5 py-1 text-[0.7rem] text-muted-foreground"
                      >
                        {cap}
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
                      className="size-4 text-[var(--brand-accent-ink)] transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>

      {/* Detailed Concept Preview Modal */}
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
              className="surface-dark relative max-h-[90svh] w-full max-w-[48rem] overflow-y-auto border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                aria-label={closeModal}
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-20 flex size-10 cursor-pointer items-center justify-center border border-white/25 bg-[var(--brand-navy-deep)]/90 text-foreground backdrop-blur-sm transition-colors hover:border-white/70"
              >
                <X className="size-4" strokeWidth={1.7} />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-[var(--brand-navy-deep)]">
                <Media
                  src={selected.image}
                  alt={selected.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-navy-deep)_42%,transparent)_0%,transparent_42%,color-mix(in_srgb,var(--brand-navy-deep)_72%,transparent)_100%)]"
                />
              </div>

              <div className="flex flex-col gap-7 p-6 lg:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/15 px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[var(--brand-violet-soft)]">
                    {selected.badge}
                  </span>
                  <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {selected.sectorLabel} · {selected.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {selected.title}
                  </h3>
                  <p className="text-[length:var(--text-body-lg)] leading-[1.64] text-muted-foreground">
                    {selected.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-2.5 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                      {contextLabel}
                    </p>
                    <p className="text-[length:var(--text-small)] leading-[1.65] text-foreground/86">
                      {selected.context}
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
                      {selected.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.55] text-foreground/90"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-[var(--brand-electric-bright)]"
                            strokeWidth={1.6}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-4 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {capabilitiesLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[0.75rem] text-foreground/88"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="border-t border-border pt-4 text-[0.75rem] text-muted-foreground">
                  {modalDisclaimer}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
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
