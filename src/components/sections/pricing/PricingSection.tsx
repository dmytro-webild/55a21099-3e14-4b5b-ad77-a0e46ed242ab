import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Info, RefreshCw } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

export type PricingTier = {
  id: string;
  title: string;
  pricePrefix?: string;
  price: string;
  currency?: string;
  description: string;
  features: string[];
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
  tag: string;
  title: string;
  description: string;
  includesLabel: string;
  tiers: PricingTier[];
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
  tag,
  title,
  description,
  includesLabel,
  tiers,
  scopeNote,
  recurring,
  cta,
}: PricingSectionProps) {
  return (
    <section
      data-drift="galaxy"
      aria-label={tag}
      className="surface-light relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-12 lg:gap-16">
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
              ? "bg-[var(--brand-violet)]"
              : "bg-[var(--brand-electric)]";
            const accentText = accentViolet
              ? "text-[var(--brand-violet-ink)]"
              : "text-[var(--brand-accent-ink)]";
            const hoverBorder = accentViolet
              ? "hover:border-[var(--brand-violet)]/45"
              : "hover:border-[var(--brand-electric)]/45";
            const priceAccentBorder = accentViolet
              ? "group-hover:border-[var(--brand-violet)]"
              : "group-hover:border-[var(--brand-electric)]";

            return (
              <BlurReveal
                key={tier.id}
                as="article"
                delay={(index % 4) * 0.06}
                className={`group relative flex h-full flex-col border border-border bg-white p-7 transition-[border-color,box-shadow] duration-300 lg:p-8 ${hoverBorder} hover:shadow-sm`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] opacity-35 transition-opacity duration-300 group-hover:opacity-100 ${accentRule}`}
                />

                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] ${accentText}`}
                  >
                    {pad(index + 1)}
                  </span>
                </div>

                <h3 className="mt-6 text-[length:var(--text-h3)] font-normal leading-[1.2] text-foreground md:min-h-[2.5em]">
                  {tier.title}
                </h3>

                {/* Price lockup */}
                <div
                  className={`mt-6 flex flex-col justify-end border-l-2 border-border pl-4 transition-colors duration-300 md:min-h-[4.25rem] ${priceAccentBorder}`}
                >
                  {tier.pricePrefix && (
                    <span className="mb-1 text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                      {tier.pricePrefix}
                    </span>
                  )}
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,1.45rem+0.7vw,2.15rem)] font-normal leading-[1] tracking-[-0.03em] text-foreground tabular-nums">
                      {tier.price}
                    </span>
                    {tier.currency && (
                      <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                        {tier.currency}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                  {tier.description}
                </p>

                <div className="mb-8 mt-7 border-t border-border pt-6">
                  <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {includesLabel}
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

                <div className="mt-auto border-t border-border pt-6">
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

        {/* Scope & complexity transparency note */}
        <BlurReveal
          delay={0.12}
          className="flex items-start gap-3 border-l-2 border-[var(--brand-electric)]/55 pl-4 text-[length:var(--text-small)] leading-[1.65] text-muted-foreground sm:items-center"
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
          className="border border-border bg-white p-7 lg:p-11"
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
                          ? "bg-[var(--brand-electric)]"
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
          <Link
            to={cta.href ?? "/contact"}
            className="btn-primary group w-full shrink-0 sm:w-auto"
          >
            <span>{cta.buttonText}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </BlurReveal>
      </div>
    </section>
  );
}
