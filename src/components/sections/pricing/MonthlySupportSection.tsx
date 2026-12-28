import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Check,
  Clock,
  Code2,
  Compass,
  FileText,
  Globe,
  Info,
  Layers,
  Minus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import type {
  MonthlyPlanItem,
  MonthlySupportCopy,
  MonthlyTermsConfig,
} from "@/utils/monthlySupportContent";

type MonthlySupportSectionProps = {
  sectionNumber?: string;
  surface?: "dark" | "light";
  copy: MonthlySupportCopy;
  termsConfig?: MonthlyTermsConfig;
};

const PLAN_ICONS: Record<MonthlyPlanItem["id"], typeof Globe> = {
  "business-website": Globe,
  "lead-booking-website": CalendarCheck,
  "online-store": ShoppingBag,
  "agent-handler": Bot,
};

const CUSTOM_ICONS: Record<string, typeof ShoppingBag> = {
  "extra-hours": Clock,
  "additional-pages": Layers,
  "catalog-expansion": ShoppingBag,
  "custom-software-maintenance": Code2,
  "higher-ai-volume": Sparkles,
  "ongoing-development": Compass,
};

export default function MonthlySupportSection({
  sectionNumber = "08",
  surface = "dark",
  copy,
  termsConfig,
}: MonthlySupportSectionProps) {
  const isDark = surface === "dark";
  const resolvedTerms: MonthlyTermsConfig = { ...copy.terms, ...termsConfig };
  const configuredEntries = (
    [
      ["billingCycle", resolvedTerms.billingCycle],
      ["cancellation", resolvedTerms.cancellation],
      ["serviceLimits", resolvedTerms.serviceLimits],
      ["responseTarget", resolvedTerms.responseTarget],
    ] as const
  ).filter((entry): entry is [keyof MonthlyTermsConfig, string] =>
    Boolean(entry[1]?.trim()),
  );

  return (
    <section
      data-drift="stars"
      aria-label={copy.tag}
      className={`${isDark ? "surface-dark" : "surface-light"} relative overflow-x-clip border-t border-border py-[var(--section-space)]`}
    >
      {/* Subtle electric blue & violet atmospheric wash distinguishing recurring care from one-time builds */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_36%_at_18%_12%,color-mix(in_srgb,var(--brand-electric)_11%,transparent)_0%,transparent_70%),radial-gradient(ellipse_44%_34%_at_86%_22%,color-mix(in_srgb,var(--brand-violet)_12%,transparent)_0%,transparent_72%)]"
        />
      )}

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-5">
            <BlurReveal as="div" className="flex flex-wrap items-center gap-3">
              <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                {sectionNumber}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              <span
                className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[var(--label-tracking)] ${
                  isDark
                    ? "border-[var(--brand-electric-bright)]/30 bg-[var(--brand-electric)]/10 text-[var(--brand-electric-bright)]"
                    : "border-[var(--brand-electric)]/30 bg-[var(--brand-electric)]/[0.06] text-[var(--brand-accent-ink)]"
                }`}
              >
                <RefreshCw aria-hidden="true" className="size-3" strokeWidth={1.8} />
                <span>{copy.badgeLabel}</span>
              </span>
            </BlurReveal>
            <BlurReveal
              as="h2"
              words={copy.title}
              delay={0.05}
              className="max-w-[18ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06]"
            />
          </div>
          <BlurReveal
            as="p"
            delay={0.14}
            className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground lg:justify-self-end"
          >
            {copy.description}
          </BlurReveal>
        </div>

        {/* Four monthly retainer cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {copy.plans.map((plan, index) => {
            const Icon = PLAN_ICONS[plan.id];
            const isGrowth = plan.accent === "gradient";
            const isViolet = plan.accent === "violet";

            const topBarClass = isGrowth
              ? "bg-[linear-gradient(90deg,var(--brand-electric-bright)_0%,var(--brand-violet-soft)_100%)] opacity-100"
              : isViolet
                ? "bg-[var(--brand-violet-soft)] opacity-55 group-hover:opacity-100"
                : "bg-[var(--brand-electric-bright)] opacity-55 group-hover:opacity-100";

            const cardSurfaceClass = isDark
              ? isGrowth
                ? "border-[var(--brand-violet-soft)]/38 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-navy-surface)_92%,var(--brand-violet)_8%)_0%,var(--brand-navy-surface)_100%)] shadow-[0_24px_60px_-34px_rgba(37,99,235,0.45)] hover:border-[var(--brand-violet-soft)]/60"
                : "border-white/12 bg-[var(--brand-navy-surface)] hover:border-[var(--brand-electric-bright)]/45"
              : isGrowth
                ? "border-[var(--brand-violet)]/40 bg-white shadow-sm hover:border-[var(--brand-violet)]/65"
                : "border-border bg-white hover:border-[var(--brand-electric)]/45";

            const accentInk = isViolet
              ? "text-[var(--brand-violet-ink)]"
              : isGrowth
                ? "text-[var(--brand-violet-ink)]"
                : "text-[var(--brand-accent-ink)]";

            const checkInk = isViolet
              ? "text-[var(--brand-violet-ink)]"
              : "text-[var(--brand-accent-ink)]";

            const iconBoxClass = isGrowth
              ? isDark
                ? "border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/15 text-[var(--brand-violet-soft)]"
                : "border-[var(--brand-violet)]/35 bg-[var(--brand-violet)]/[0.08] text-[var(--brand-violet)]"
              : isViolet
                ? isDark
                  ? "border-[var(--brand-violet-soft)]/35 bg-white/[0.03] text-[var(--brand-violet-soft)]"
                  : "border-[var(--brand-violet)]/30 bg-[var(--brand-violet)]/[0.05] text-[var(--brand-violet)]"
                : isDark
                  ? "border-[var(--brand-electric-bright)]/35 bg-white/[0.03] text-[var(--brand-electric-bright)]"
                  : "border-[var(--brand-electric)]/30 bg-[var(--brand-electric)]/[0.05] text-[var(--brand-electric)]";

            return (
              <BlurReveal
                key={plan.id}
                as="article"
                delay={(index % 4) * 0.06}
                className={`group relative flex h-full flex-col border p-7 transition-[border-color,box-shadow] duration-300 lg:p-8 xl:p-7 ${cardSurfaceClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${topBarClass}`}
                />

                {/* Top row: index + subtle discipline icon */}
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${accentInk}`}
                  >
                    {plan.number}
                  </span>
                  <div
                    className={`flex size-9 items-center justify-center border transition-colors duration-300 ${iconBoxClass}`}
                  >
                    <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
                  </div>
                </div>

                {/* Title & audience summary */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <h3 className="text-[length:var(--text-h3)] font-normal leading-[1.2] text-foreground md:min-h-[2.5em] xl:min-h-[3.6em]">
                    {plan.title}
                  </h3>
                  <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground min-[64rem]:min-h-[3.2em]">
                    {plan.summary}
                  </p>
                </div>

                {/* Distinct monthly vs. upfront payment breakdown */}
                <div className="mt-7 flex flex-col border-y border-border">
                  {/* Monthly (recurring) line item */}
                  <div
                    className={`flex flex-col gap-1 border-l-2 py-4 pl-4 transition-colors duration-300 ${
                      isGrowth
                        ? isDark
                          ? "border-[var(--brand-violet-soft)]"
                          : "border-[var(--brand-violet)]"
                        : isViolet
                          ? isDark
                            ? "border-[var(--brand-violet-soft)]/55 group-hover:border-[var(--brand-violet-soft)]"
                            : "border-[var(--brand-violet)]/55 group-hover:border-[var(--brand-violet)]"
                          : isDark
                            ? "border-[var(--brand-electric-bright)]/55 group-hover:border-[var(--brand-electric-bright)]"
                            : "border-[var(--brand-electric)]/55 group-hover:border-[var(--brand-electric)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                      <span
                        className={`text-[0.6875rem] font-semibold uppercase tracking-[0.12em] ${accentInk}`}
                      >
                        {copy.monthlyPaymentLabel}
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {copy.recurringLabel}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-0.5">
                      <span className="font-[family-name:var(--font-heading)] text-[clamp(1.7rem,1.4rem+0.7vw,2.15rem)] font-normal leading-[1] tracking-[-0.03em] text-foreground tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  {/* Separate upfront (one-time) build line item */}
                  <div className="flex flex-col gap-1 border-t border-l-2 border-t-border border-l-transparent py-3.5 pl-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {copy.upfrontPaymentLabel}
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {copy.oneTimeLabel}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-0.5">
                      {plan.upfrontPrefix && (
                        <span className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                          {plan.upfrontPrefix}
                        </span>
                      )}
                      <span className="font-[family-name:var(--font-heading)] text-[1.25rem] font-normal leading-[1.1] tracking-[-0.02em] text-foreground/85 tabular-nums">
                        {plan.upfrontPrice}
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {plan.upfrontCurrency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Features list */}
                <div className="mb-8 mt-8 border-t border-border pt-6">
                  <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/80">
                    {plan.includesLabel}
                  </p>
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.52] text-foreground/88"
                      >
                        <Check
                          aria-hidden="true"
                          className={`mt-0.5 size-3.5 shrink-0 ${checkInk}`}
                          strokeWidth={2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom action */}
                <div className="mt-auto border-t border-border pt-6">
                  <Link
                    to={`/contact?service=${encodeURIComponent(plan.serviceOption)}`}
                    className={
                      isGrowth
                        ? "btn-primary group/cta w-full justify-between"
                        : "btn-link group/link text-foreground"
                    }
                  >
                    <span>{plan.linkText}</span>
                    {isGrowth ? (
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 ${checkInk}`}
                        strokeWidth={1.6}
                      />
                    )}
                  </Link>
                </div>
              </BlurReveal>
            );
          })}
        </div>

        {/* Exclusions ("Not included") & agreement terms transparency bar */}
        <BlurReveal
          delay={0.12}
          className={`grid grid-cols-1 border border-border lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] ${
            isDark ? "bg-white/[0.02]" : "bg-white"
          }`}
        >
          <div className="flex items-start gap-3.5 p-6 lg:border-r lg:border-border lg:p-7">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[var(--brand-accent-ink)]"
              strokeWidth={1.65}
            />
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                {copy.exclusionsTitle}
              </p>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {copy.exclusionsItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[length:var(--text-small)] leading-[1.52] text-muted-foreground"
                  >
                    <Minus
                      aria-hidden="true"
                      className="mt-1 size-3 shrink-0 text-[var(--brand-violet-ink)]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-t border-border p-6 lg:border-t-0 lg:p-7">
            <FileText
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[var(--brand-violet-ink)]"
              strokeWidth={1.65}
            />
            <div className="flex flex-col gap-2">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/85">
                {copy.termsTitle}
              </p>
              {configuredEntries.length > 0 && (
                <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 pt-0.5 sm:grid-cols-2 lg:grid-cols-1">
                  {configuredEntries.map(([key, value]) => (
                    <div key={key} className="flex flex-col gap-0.5">
                      <dt className="text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground/80">
                        {copy.termsLabels[key]}
                      </dt>
                      <dd className="text-[length:var(--text-small)] font-medium leading-[1.45] text-foreground/90">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="pt-1 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                {copy.termsFallbackNote}
              </p>
            </div>
          </div>
        </BlurReveal>

        {/* Custom monthly agreements band */}
        <BlurReveal
          delay={0.16}
          className={`relative border border-border p-7 lg:p-12 ${
            isDark
              ? "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--brand-electric)_9%,transparent)_0%,color-mix(in_srgb,var(--brand-violet)_8%,transparent)_52%,var(--brand-navy-surface)_100%)]"
              : "bg-white"
          }`}
        >
          <span
            aria-hidden="true"
            className="brand-rule absolute inset-x-0 top-0 h-[2px] opacity-90"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-violet-ink)]">
                {copy.custom.tag}
              </p>
              <h3 className="text-[length:var(--text-h2)] font-normal leading-[1.1] text-foreground">
                {copy.custom.title}
              </h3>
              <p className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {copy.custom.description}
              </p>
              <div className="pt-2 w-full sm:w-auto">
                <Link
                  to={`/contact?service=${encodeURIComponent(copy.custom.serviceOption)}`}
                  className="btn-primary group w-full sm:w-auto"
                >
                  <span>{copy.custom.ctaText}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:border-l lg:border-border lg:pl-12">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {copy.custom.listLabel}
              </p>
              <ul className="grid grid-cols-1 border-t border-border sm:grid-cols-2 sm:gap-x-8">
                {copy.custom.items.map((item, idx) => {
                  const ItemIcon = CUSTOM_ICONS[item.id] ?? Compass;
                  const accentViolet = idx % 2 === 1;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3.5 border-b border-border py-4.5"
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center border ${
                          isDark
                            ? accentViolet
                              ? "border-[var(--brand-violet-soft)]/30 bg-[var(--brand-violet)]/10 text-[var(--brand-violet-soft)]"
                              : "border-[var(--brand-electric-bright)]/30 bg-[var(--brand-electric)]/10 text-[var(--brand-electric-bright)]"
                            : accentViolet
                              ? "border-[var(--brand-violet)]/30 bg-[var(--brand-violet)]/[0.06] text-[var(--brand-violet)]"
                              : "border-[var(--brand-electric)]/30 bg-[var(--brand-electric)]/[0.06] text-[var(--brand-electric)]"
                        }`}
                      >
                        <ItemIcon aria-hidden="true" className="size-3.5" strokeWidth={1.65} />
                      </span>
                      <span className="text-[length:var(--text-small)] font-medium leading-[1.45] text-foreground">
                        {item.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
