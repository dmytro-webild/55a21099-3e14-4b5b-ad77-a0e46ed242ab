import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  Minus,
  RefreshCw,
} from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

export type PricingTier = {
  id: string;
  title: string;
  pricePrefix?: string;
  price: string;
  currency?: string;
  retainerPrice?: string;
  retainerPeriod?: string;
  description: string;
  includesLabel?: string;
  features: string[];
  retainerSummary?: string;
  linkText: string;
  serviceOption: string;
};

export type RecurringService = {
  id: string;
  title: string;
  description: string;
};

type PricingSectionProps = {
  sectionNumber?: string;
  surface?: "light" | "dark";
  tag: string;
  title: string;
  description: string;
  includesLabel: string;
  upfrontLabel?: string;
  oneTimeLabel?: string;
  monthlyLabel?: string;
  recurringLabel?: string;
  retainerLabel?: string;
  tiers: PricingTier[];
  exclusions?: {
    title: string;
    items: string[];
  };
  scopeNote: string;
  recurring?: {
    tag: string;
    title: string;
    description: string;
    planLabel: string;
    items: RecurringService[];
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    href?: string;
  };
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function PricingSection({
  sectionNumber = "07",
  surface = "light",
  tag,
  title,
  description,
  includesLabel,
  upfrontLabel = "Upfront",
  oneTimeLabel = "One-time",
  monthlyLabel = "Monthly",
  recurringLabel = "Recurring",
  retainerLabel = "Monthly retainer",
  tiers,
  exclusions,
  scopeNote,
  recurring,
  cta,
}: PricingSectionProps) {
  const isDark = surface === "dark";
  const ctaHref = cta.href ?? "/contact";
  const isHashCta = ctaHref.startsWith("#");

  return (
    <section
      data-drift="galaxy"
      aria-label={tag}
      className={`${isDark ? "surface-dark" : "surface-light"} relative overflow-x-clip border-t border-border py-[var(--section-space)]`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_36%_at_18%_14%,color-mix(in_srgb,var(--brand-electric)_11%,transparent)_0%,transparent_72%),radial-gradient(ellipse_42%_34%_at_86%_24%,color-mix(in_srgb,var(--brand-violet)_11%,transparent)_0%,transparent_72%)]"
        />
      )}

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        {/* Section header */}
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

        {/* Four pricing cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {tiers.map((tier, index) => {
            const accentViolet = index === 1 || index === 3;
            const accentRule = accentViolet
              ? isDark
                ? "bg-[var(--brand-violet-soft)]"
                : "bg-[var(--brand-violet)]"
              : isDark
                ? "bg-[var(--brand-electric-bright)]"
                : "bg-[var(--brand-electric)]";
            const accentText = accentViolet
              ? "text-[var(--brand-violet-ink)]"
              : "text-[var(--brand-accent-ink)]";
            const cardSurface = isDark
              ? "border-white/12 bg-[var(--brand-navy-surface)] hover:shadow-[0_24px_60px_-34px_rgba(37,99,235,0.42)]"
              : "border-border bg-white hover:shadow-sm";
            const hoverBorder = accentViolet
              ? isDark
                ? "hover:border-[var(--brand-violet-soft)]/55"
                : "hover:border-[var(--brand-violet)]/45"
              : isDark
                ? "hover:border-[var(--brand-electric-bright)]/55"
                : "hover:border-[var(--brand-electric)]/45";

            return (
              <BlurReveal
                key={tier.id}
                as="article"
                delay={(index % 4) * 0.06}
                className={`group relative flex h-full flex-col border p-7 transition-[border-color,box-shadow] duration-300 lg:p-8 xl:p-7 ${cardSurface} ${hoverBorder}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] opacity-40 transition-opacity duration-300 group-hover:opacity-100 ${accentRule}`}
                />

                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${accentText}`}
                  >
                    {pad(index + 1)}
                  </span>
                </div>

                <h3 className="mt-6 text-[length:var(--text-h3)] font-normal leading-[1.2] text-foreground md:min-h-[2.5em] xl:min-h-[3.6em]">
                  {tier.title}
                </h3>

                {/* Distinct upfront vs. monthly payment breakdown */}
                <div className="mt-6 flex flex-col border-y border-border">
                  {/* Upfront (one-time) line item */}
                  <div
                    className={`flex flex-col gap-1 border-l-2 py-4 pl-4 transition-colors duration-300 ${
                      accentViolet
                        ? isDark
                          ? "border-[var(--brand-violet-soft)]/55 group-hover:border-[var(--brand-violet-soft)]"
                          : "border-[var(--brand-violet)]/55 group-hover:border-[var(--brand-violet)]"
                        : isDark
                          ? "border-[var(--brand-electric-bright)]/55 group-hover:border-[var(--brand-electric-bright)]"
                          : "border-[var(--brand-electric)]/55 group-hover:border-[var(--brand-electric)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {upfrontLabel}
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {oneTimeLabel}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-0.5">
                      {tier.pricePrefix && (
                        <span className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                          {tier.pricePrefix}
                        </span>
                      )}
                      <span className="font-[family-name:var(--font-heading)] text-[clamp(1.7rem,1.4rem+0.7vw,2.1rem)] font-normal leading-[1] tracking-[-0.03em] text-foreground tabular-nums">
                        {tier.price}
                      </span>
                      {tier.currency && (
                        <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                          {tier.currency}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Monthly (recurring) line item */}
                  {tier.retainerPrice && (
                    <div className="flex flex-col gap-1 border-t border-l-2 border-t-border border-l-transparent py-3.5 pl-4">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] ${accentText}`}
                        >
                          <RefreshCw
                            aria-hidden="true"
                            className="size-3 shrink-0"
                            strokeWidth={1.85}
                          />
                          <span>{monthlyLabel}</span>
                        </span>
                        <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                          {recurringLabel}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-0.5">
                        <span className="font-[family-name:var(--font-heading)] text-[1.35rem] font-normal leading-[1.1] tracking-[-0.02em] text-foreground tabular-nums">
                          {tier.retainerPrice}
                        </span>
                        {tier.retainerPeriod && (
                          <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                            {tier.retainerPeriod}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <p className="mt-5 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                  {tier.description}
                </p>

                <div className="mt-7 border-t border-border pt-6">
                  <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {tier.includesLabel ?? includesLabel}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.5] text-foreground/88"
                      >
                        <Check
                          aria-hidden="true"
                          className={`mt-0.5 size-3.5 shrink-0 ${accentText}`}
                          strokeWidth={2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.retainerSummary && (
                  <div
                    className={`mt-6 mb-7 border-l-2 p-4 ${
                      isDark ? "bg-white/[0.025]" : "bg-[var(--muted)]/60"
                    } ${
                      accentViolet
                        ? isDark
                          ? "border-[var(--brand-violet-soft)]/50"
                          : "border-[var(--brand-violet)]/50"
                        : isDark
                          ? "border-[var(--brand-electric-bright)]/50"
                          : "border-[var(--brand-electric)]/50"
                    }`}
                  >
                    <div className={`mb-2 flex items-center gap-2 ${accentText}`}>
                      <RefreshCw
                        aria-hidden="true"
                        className="size-3 shrink-0"
                        strokeWidth={1.85}
                      />
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)]">
                        {retainerLabel}
                        {tier.retainerPrice
                          ? ` · ${tier.retainerPrice.replace(/^\+\s*/, "")}${tier.retainerPeriod ? ` ${tier.retainerPeriod}` : ""}`
                          : ""}
                      </p>
                    </div>
                    <p className="text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {tier.retainerSummary}
                    </p>
                  </div>
                )}

                <div className={`${tier.retainerSummary ? "" : "mt-8 "}mt-auto border-t border-border pt-6`}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(tier.serviceOption)}`}
                    className="btn-link group/link text-foreground"
                  >
                    <span>{tier.linkText}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 ${accentText}`}
                      strokeWidth={1.6}
                    />
                  </Link>
                </div>
              </BlurReveal>
            );
          })}
        </div>

        {/* Not included exclusions panel */}
        {exclusions && exclusions.items.length > 0 && (
          <BlurReveal
            delay={0.1}
            className={`border p-7 lg:p-9 ${
              isDark
                ? "border-white/12 bg-[var(--brand-navy-surface)]"
                : "border-border bg-white"
            }`}
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)] lg:gap-12">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-[var(--brand-accent-ink)]">
                  <Info aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.65} />
                  <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                    {exclusions.title}
                  </h3>
                </div>
              </div>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
                {exclusions.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground"
                  >
                    <Minus
                      aria-hidden="true"
                      className="mt-1 size-3.5 shrink-0 text-[var(--brand-violet-ink)]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurReveal>
        )}

        {/* Scope & complexity transparency note */}
        <BlurReveal
          delay={0.12}
          className={`flex items-start gap-3 border-l-2 pl-4 text-[length:var(--text-small)] leading-[1.65] text-muted-foreground sm:items-center ${
            isDark
              ? "border-[var(--brand-electric-bright)]/55"
              : "border-[var(--brand-electric)]/55"
          }`}
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-[var(--brand-accent-ink)] sm:mt-0"
            strokeWidth={1.6}
          />
          <p>{scopeNote}</p>
        </BlurReveal>

        {/* Optional recurring services */}
        {recurring && (
          <BlurReveal
            delay={0.16}
            className={`border p-7 lg:p-11 ${
              isDark
                ? "border-white/12 bg-[var(--brand-navy-surface)]"
                : "border-border bg-white"
            }`}
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
              <div className="flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2.5 text-[var(--brand-violet-ink)]">
                    <RefreshCw className="size-3.5" strokeWidth={1.75} />
                    <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
                      {recurring.tag}
                    </p>
                  </div>
                  <h3 className="text-[length:var(--text-h2)] font-normal leading-[1.12] text-foreground">
                    {recurring.title}
                  </h3>
                  <p className="max-w-[28rem] text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                    {recurring.description}
                  </p>
                </div>

                <div className="w-fit border-t border-border pt-4">
                  <p className="font-[family-name:var(--font-heading)] text-[1.2rem] font-normal text-foreground">
                    {recurring.planLabel}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:border-l lg:border-border lg:pl-12">
                {recurring.items.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-2 py-5 first:pt-0 last:pb-0 ${
                      index < recurring.items.length - 1 ? "border-b border-border" : ""
                    } ${index === recurring.items.length - 2 ? "sm:border-b-0" : ""} ${
                      index < 2 ? "sm:pt-2" : "sm:pb-2"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`size-1.5 shrink-0 ${
                          index % 2 === 0
                            ? isDark
                              ? "bg-[var(--brand-electric-bright)]"
                              : "bg-[var(--brand-electric)]"
                            : isDark
                              ? "bg-[var(--brand-violet-soft)]"
                              : "bg-[var(--brand-violet)]"
                        }`}
                      />
                      <h4 className="font-[family-name:var(--font-heading)] text-[1.125rem] font-normal text-foreground">
                        {item.title}
                      </h4>
                    </div>
                    <p className="pl-4 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BlurReveal>
        )}

        {/* Prominent CTA strip */}
        <BlurReveal
          delay={0.2}
          className="relative flex flex-col gap-6 border-t border-border pt-10 lg:flex-row lg:items-center lg:justify-between lg:pt-12"
        >
          <span
            aria-hidden="true"
            className="brand-rule absolute inset-x-0 top-0 h-[2px] opacity-85"
          />
          <div className="flex max-w-[38rem] flex-col gap-2">
            <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
              {cta.title}
            </h3>
            <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
              {cta.description}
            </p>
          </div>
          {isHashCta ? (
            <a
              href={ctaHref}
              className="btn-primary group w-full shrink-0 sm:w-auto"
            >
              <span>{cta.buttonText}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          ) : (
            <Link
              to={ctaHref}
              className="btn-primary group w-full shrink-0 sm:w-auto"
            >
              <span>{cta.buttonText}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          )}
        </BlurReveal>
      </div>
    </section>
  );
}
