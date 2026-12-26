import { Link } from "react-router-dom";
import { ArrowRight, Globe, MapPin } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type AboutPresenceSectionProps = {
  number: string;
  tag: string;
  title: string;
  description: string;
  citiesLabel: string;
  cities: { name: string; detail: string }[];
  languageLabel: string;
  languageDetail: string;
  ctaText: string;
};

export default function AboutPresenceSection({
  number,
  tag,
  title,
  description,
  citiesLabel,
  cities,
  languageLabel,
  languageDetail,
  ctaText,
}: AboutPresenceSectionProps) {
  return (
    <section
      data-drift="stars"
      aria-label={tag}
      className="surface-dark relative border-t border-border py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <BlurReveal className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
              {number}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-border" />
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          </div>

          <h2 className="max-w-[17ch] text-balance text-[length:var(--text-h1)] font-normal leading-[1.06] text-foreground">
            {title}
          </h2>

          <p className="max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
            {description}
          </p>

          <div className="pt-2">
            <Link to="/contact" className="btn-primary group">
              <span>{ctaText}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </BlurReveal>

        <BlurReveal delay={0.14} className="flex flex-col justify-between gap-8 lg:border-l lg:border-border lg:pl-14">
          <div className="flex flex-col gap-5">
            <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {citiesLabel}
            </p>
            <div className="grid grid-cols-1 border-y border-border sm:grid-cols-2">
              {cities.map((city, idx) => (
                <div
                  key={city.name}
                  className={`flex flex-col gap-3 py-6 ${
                    idx > 0 ? "border-t border-border sm:border-l sm:border-t-0 sm:pl-7" : "sm:pr-7"
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-foreground">
                    <MapPin
                      aria-hidden="true"
                      className={`size-4 ${
                        idx === 0 ? "text-[var(--brand-electric-bright)]" : "text-[var(--brand-violet-soft)]"
                      }`}
                      strokeWidth={1.6}
                    />
                    <span className="font-[family-name:var(--font-heading)] text-[1.2rem] font-normal">
                      {city.name}
                    </span>
                  </div>
                  <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                    {city.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-4 border border-border bg-white/[0.02] p-6">
            <Globe
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-[var(--brand-electric-bright)]"
              strokeWidth={1.6}
            />
            <div className="flex flex-col gap-1.5">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
                {languageLabel}
              </p>
              <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                {languageDetail}
              </p>
            </div>
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
