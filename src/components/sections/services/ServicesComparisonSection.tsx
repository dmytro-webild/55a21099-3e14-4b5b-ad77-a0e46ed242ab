"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import type { ComparisonRow, ServiceDetailId } from "@/utils/servicesContent";

type ComparisonColumn = {
  id: ServiceDetailId;
  number: string;
  title: string;
  shortTitle: string;
};

type ServicesComparisonSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  dimensionLabel: string;
  viewServiceLabel: string;
  enquireLabel: string;
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  ctaOptions: Record<ServiceDetailId, string>;
  onSelectService?: (option: string) => void;
};

export default function ServicesComparisonSection({
  number,
  tag,
  title,
  description,
  dimensionLabel,
  viewServiceLabel,
  enquireLabel,
  columns,
  rows,
  ctaOptions,
  onSelectService,
}: ServicesComparisonSectionProps) {
  const [focused, setFocused] = useState<ServiceDetailId | null>(null);
  const [mobileSelected, setMobileSelected] = useState<ServiceDetailId>("website-design");

  const activeMobileCol = columns.find((col) => col.id === mobileSelected) ?? columns[0];

  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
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
              className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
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

        {/* Desktop architectural comparison matrix */}
        <BlurReveal delay={0.1} className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[54rem] border-collapse border-t border-border text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="w-[16%] py-6 pr-6 align-bottom text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {dimensionLabel}
                </th>
                {columns.map((col) => {
                  const isFocused = focused === col.id;
                  return (
                    <th
                      key={col.id}
                      onMouseEnter={() => setFocused(col.id)}
                      onMouseLeave={() => setFocused(null)}
                      className={`w-[21%] border-l border-border px-6 py-6 align-top transition-colors duration-200 ${
                        isFocused ? "bg-white/[0.035]" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setFocused((prev) => (prev === col.id ? null : col.id))}
                        className="flex w-full cursor-pointer flex-col items-start gap-2.5 text-left focus-visible:outline-none"
                      >
                        <span
                          className={`text-[0.6875rem] font-medium tabular-nums tracking-[0.14em] ${
                            col.number === "02" || col.number === "04"
                              ? "text-[var(--brand-violet-soft)]"
                              : "text-[var(--brand-electric-bright)]"
                          }`}
                        >
                          {col.number}
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-[1.1875rem] font-normal leading-[1.2] text-foreground">
                          {col.title}
                        </span>
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border">
                  <th
                    scope="row"
                    className="py-6 pr-6 align-top font-sans text-[length:var(--text-small)] font-medium text-foreground"
                  >
                    {row.dimension}
                  </th>
                  {columns.map((col) => {
                    const isFocused = focused === col.id;
                    return (
                      <td
                        key={col.id}
                        onMouseEnter={() => setFocused(col.id)}
                        onMouseLeave={() => setFocused(null)}
                        className={`border-l border-border px-6 py-6 align-top text-[length:var(--text-small)] leading-[1.62] transition-colors duration-200 ${
                          isFocused
                            ? "bg-white/[0.035] text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {row.values[col.id]}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-b border-border">
                <td className="py-6 pr-6" />
                {columns.map((col) => {
                  const isFocused = focused === col.id;
                  return (
                    <td
                      key={col.id}
                      onMouseEnter={() => setFocused(col.id)}
                      onMouseLeave={() => setFocused(null)}
                      className={`border-l border-border px-6 py-6 align-middle transition-colors duration-200 ${
                        isFocused ? "bg-white/[0.035]" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-5">
                        <a
                          href="#contact"
                          onClick={() => onSelectService?.(ctaOptions[col.id])}
                          className="btn-link group text-foreground"
                        >
                          <span>{enquireLabel}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 text-[var(--brand-electric-bright)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={1.6}
                          />
                        </a>
                        <a
                          href={`#${col.id}`}
                          className="text-[0.75rem] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {viewServiceLabel}
                        </a>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </BlurReveal>

        {/* Mobile / tablet clean tabbed comparison view */}
        <div className="flex flex-col gap-6 lg:hidden">
          <div
            role="tablist"
            aria-label={tag}
            className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4"
          >
            {columns.map((col) => {
              const active = col.id === mobileSelected;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileSelected(col.id)}
                  className={`flex cursor-pointer flex-col items-start gap-1 px-4 py-3.5 text-left transition-colors ${
                    active
                      ? "bg-[var(--brand-electric)] text-[var(--brand-cloud)]"
                      : "bg-[var(--brand-navy)] text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="text-[0.6875rem] tabular-nums tracking-[0.14em] opacity-85">
                    {col.number}
                  </span>
                  <span className="text-[length:var(--text-small)] font-medium">
                    {col.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="border-t border-border">
            <div className="border-b border-border py-5">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-normal text-foreground">
                {activeMobileCol.title}
              </h3>
            </div>
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex flex-col gap-1.5 border-b border-border py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {row.dimension}
                </p>
                <p className="text-[length:var(--text-body)] leading-[1.6] text-foreground/90">
                  {row.values[activeMobileCol.id]}
                </p>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-6 pt-6">
              <a
                href="#contact"
                onClick={() => onSelectService?.(ctaOptions[activeMobileCol.id])}
                className="btn-primary group"
              >
                <span>{enquireLabel}</span>
                <ArrowUpRight className="size-4" strokeWidth={1.6} />
              </a>
              <a
                href={`#${activeMobileCol.id}`}
                className="btn-link text-muted-foreground"
              >
                <span>{viewServiceLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
