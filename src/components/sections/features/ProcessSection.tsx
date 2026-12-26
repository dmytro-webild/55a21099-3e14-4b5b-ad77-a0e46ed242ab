"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";

type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
};

type ProcessSectionProps = {
  tag: string;
  title: string;
  description: string;
  deliverablesLabel: string;
  steps: ProcessStep[];
};

export default function ProcessSection({
  tag,
  title,
  description,
  deliverablesLabel,
  steps,
}: ProcessSectionProps) {
  const [active, setActive] = useState(0);
  const current = steps[active] ?? steps[0];

  return (
    <section
      data-drift="model"
      aria-label={tag}
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col gap-10 p-6 lg:gap-12 lg:p-12">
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
            className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </BlurReveal>
        </div>

        {/* Desktop interactive 5-step timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-6">
            <div aria-hidden="true" className="h-px w-full bg-border" />
            <div
              aria-hidden="true"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              className="brand-rule absolute inset-y-0 left-0 h-px transition-[width] duration-500 ease-[var(--ease-out)]"
            />
          </div>

          <div
            role="tablist"
            aria-label={tag}
            className="grid grid-cols-5 gap-3"
          >
            {steps.map((step, index) => {
              const isActive = index === active;
              return (
                <button
                  key={step.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(index)}
                  className={`group flex cursor-pointer flex-col gap-2 border p-4 text-left transition-colors duration-250 focus-visible:outline-none ${
                    isActive
                      ? "border-[var(--brand-electric-bright)] bg-[color-mix(in_srgb,var(--brand-electric)_12%,transparent)] text-foreground"
                      : "border-border bg-transparent text-muted-foreground hover:border-foreground/35 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] ${
                      isActive ? "text-[var(--brand-electric-bright)]" : "text-muted-foreground"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span className="font-[family-name:var(--font-heading)] text-[1.1875rem] font-normal">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 border border-border bg-[color-mix(in_srgb,var(--deep)_68%,transparent)] p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start gap-12"
              >
                <div className="flex flex-col gap-4">
                  <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-violet-soft)]">
                    {`[ ${current.step} / 0${steps.length} ]`}
                  </span>
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {current.title}
                  </h3>
                  <p className="max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                    {current.summary}
                  </p>
                </div>

                <div className="border-l border-border pl-8">
                  <p className="mb-4 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {deliverablesLabel}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {current.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-[length:var(--text-body)] text-foreground/90">
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 rounded-full bg-[var(--brand-electric-bright)]"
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

        {/* Mobile / tablet stacked vertical timeline */}
        <div className="flex flex-col lg:hidden">
          {steps.map((step, index) => (
            <BlurReveal
              key={step.step}
              as="article"
              delay={index * 0.05}
              className={`flex flex-col gap-3 border-border py-6 first:pt-2 last:pb-2 ${index > 0 ? "border-t" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[var(--brand-electric-bright)]">
                  {`[ ${step.step} ]`}
                </span>
                <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                {step.summary}
              </p>
              <ul className="mt-1 flex flex-col gap-1.5">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/85">
                    <span aria-hidden="true" className="size-1 rounded-full bg-[var(--brand-violet-soft)]" />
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
