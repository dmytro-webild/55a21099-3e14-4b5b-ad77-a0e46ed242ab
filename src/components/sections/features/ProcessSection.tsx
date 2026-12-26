"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
};

type ProcessSectionProps = {
  sectionNumber?: string;
  tag: string;
  title: string;
  description: string;
  deliverablesLabel: string;
  prevLabel?: string;
  nextLabel?: string;
  steps: ProcessStep[];
};

export default function ProcessSection({
  sectionNumber = "05",
  tag,
  title,
  description,
  deliverablesLabel,
  prevLabel = "Previous step",
  nextLabel = "Next step",
  steps,
}: ProcessSectionProps) {
  const [active, setActive] = useState(0);
  const current = steps[active] ?? steps[0];

  return (
    <section
      data-drift="model"
      aria-label={tag}
      className="surface-light relative py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-5">
            <BlurReveal as="div" className="flex items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                {sectionNumber}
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
              className="max-w-[19ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
            />
          </div>
          <BlurReveal
            as="p"
            delay={0.14}
            className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground lg:justify-self-end"
          >
            {description}
          </BlurReveal>
        </div>

        {/* Desktop interactive 5-step architectural timeline */}
        <div className="hidden lg:block">
          <div className="relative border-t border-border">
            <div
              aria-hidden="true"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              className="brand-rule absolute -top-px left-0 h-[2px] transition-[width] duration-500 ease-[var(--ease-out)]"
            />
            <div role="tablist" aria-label={tag} className="grid grid-cols-5">
              {steps.map((step, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={step.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(index)}
                    className={`group relative flex cursor-pointer flex-col gap-3 border-b border-border px-4 py-6 text-left transition-colors duration-250 first:pl-0 last:pr-0 focus-visible:outline-none ${
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] transition-colors ${
                        isActive ? "text-[var(--brand-accent-ink)]" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-normal">
                      {step.title}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="process-active-tab"
                        aria-hidden="true"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--brand-electric)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-start gap-16"
              >
                <div className="flex flex-col gap-5">
                  <span className="text-[length:var(--text-label)] font-medium tabular-nums uppercase tracking-[var(--label-tracking)] text-[var(--brand-violet-ink)]">
                    {`${current.step} / ${String(steps.length).padStart(2, "0")}`}
                  </span>
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {current.title}
                  </h3>
                  <p className="max-w-[40rem] text-[length:var(--text-body-lg)] leading-[1.68] text-muted-foreground">
                    {current.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={prevLabel}
                      disabled={active === 0}
                      onClick={() => setActive((v) => Math.max(0, v - 1))}
                      className="flex size-10 cursor-pointer items-center justify-center border border-border text-foreground transition-colors duration-200 hover:border-[var(--brand-electric)] hover:text-[var(--brand-accent-ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground"
                    >
                      <ArrowLeft className="size-4" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      aria-label={nextLabel}
                      disabled={active === steps.length - 1}
                      onClick={() => setActive((v) => Math.min(steps.length - 1, v + 1))}
                      className="flex size-10 cursor-pointer items-center justify-center border border-border text-foreground transition-colors duration-200 hover:border-[var(--brand-electric)] hover:text-[var(--brand-accent-ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground"
                    >
                      <ArrowRight className="size-4" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>

                <div className="border-l border-border pl-12 pt-1">
                  <p className="mb-5 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {deliverablesLabel}
                  </p>
                  <ul className="flex flex-col border-t border-border">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3.5 border-b border-border py-3.5 text-[length:var(--text-body)] text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 bg-[var(--brand-electric)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / tablet stacked editorial timeline */}
        <div className="flex flex-col border-t border-border lg:hidden">
          {steps.map((step, index) => (
            <BlurReveal
              key={step.step}
              as="article"
              delay={index * 0.05}
              className="flex flex-col gap-3.5 border-b border-border py-7"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                  {step.step}
                </span>
                <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {step.summary}
              </p>
              <ul className="mt-1 flex flex-col gap-2">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[length:var(--text-small)] text-foreground/85">
                    <span aria-hidden="true" className="size-1 bg-[var(--brand-violet)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
