import { Link } from "react-router-dom";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import IndustryMotifVisual from "@/components/sections/industries/IndustryMotifVisual";
import type { IndustryDetailItem } from "@/utils/industriesContent";

type IndustryDetailBandProps = {
  sector: IndustryDetailItem;
  surface: "dark" | "light";
  servicesLabel: string;
};

export default function IndustryDetailBand({
  sector,
  surface,
  servicesLabel,
}: IndustryDetailBandProps) {
  const isDark = surface === "dark";
  const contactTarget = `/contact?service=${encodeURIComponent(sector.ctaServiceKey)}`;

  return (
    <section
      id={sector.id}
      data-section={`industry-${sector.id}`}
      data-drift={isDark ? "stars" : "model"}
      aria-label={sector.title}
      className={`${isDark ? "surface-dark" : "surface-light"} relative scroll-mt-28 border-t border-border py-16 lg:py-24`}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
        {/* Left editorial anchor column */}
        <BlurReveal className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
              {sector.number}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-border" />
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {sector.tagline}
            </p>
          </div>

          <h2 className="max-w-[16ch] text-balance text-[length:var(--text-h2)] font-normal leading-[1.06] text-foreground">
            {sector.title}
          </h2>

          <p className="max-w-[32rem] text-balance text-[length:var(--text-body)] leading-[1.68] text-muted-foreground">
            {sector.overview}
          </p>

          <div className="pt-1">
            <IndustryMotifVisual id={sector.id} surface={surface} />
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-5">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {servicesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {sector.recommendedServices.map((srv) => (
                <span
                  key={srv}
                  className={`border px-3 py-1.5 text-[0.75rem] ${
                    isDark
                      ? "border-white/15 bg-white/[0.03] text-foreground/86"
                      : "border-border bg-white text-foreground/86"
                  }`}
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link to={contactTarget} className="btn-link group text-foreground">
              <span>{sector.ctaText}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-[var(--brand-accent-ink)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </BlurReveal>

        {/* Right two-part opportunity breakdown: Digital + AI */}
        <div className="grid grid-cols-1 content-center gap-10 lg:border-l lg:border-border lg:pl-14">
          <BlurReveal delay={0.08} className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center border border-[var(--brand-electric)]/40 text-[var(--brand-accent-ink)]">
                <Layers className="size-4" strokeWidth={1.6} />
              </span>
              <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                {sector.digitalTitle}
              </h3>
            </div>

            <ul className="flex flex-col border-t border-border">
              {sector.digitalOpportunities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 border-b border-border py-3.5 text-[length:var(--text-body)] leading-[1.58] text-foreground/88"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 bg-[var(--brand-electric)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </BlurReveal>

          <BlurReveal delay={0.16} className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center border border-[var(--brand-violet)]/40 text-[var(--brand-violet-ink)]">
                <Sparkles className="size-4" strokeWidth={1.6} />
              </span>
              <h3 className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                {sector.aiTitle}
              </h3>
            </div>

            <ul className="flex flex-col border-t border-border">
              {sector.aiOpportunities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 border-b border-border py-3.5 text-[length:var(--text-body)] leading-[1.58] text-foreground/88"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 bg-[var(--brand-violet)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
