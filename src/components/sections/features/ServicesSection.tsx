import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  linkText: string;
};

type ServicesSectionProps = {
  tag: string;
  title: string;
  description: string;
  items: ServiceItem[];
};

const pad = (n: number) => String(n).padStart(2, "0");

function ServiceVisual({ id }: { id: string }) {
  if (id === "web") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-border bg-[var(--brand-navy-deep)] p-5 transition-colors duration-300 group-hover:border-white/20"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex gap-1.5">
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-[var(--brand-electric-bright)]" />
          </div>
          <span className="text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-white/35">
            UI · CMS · SEO
          </span>
        </div>
        <div className="grid grid-cols-[1.45fr_1fr] items-end gap-5 pt-4">
          <div className="flex flex-col gap-2.5">
            <div className="h-3 w-4/5 bg-white/85 transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
            <div className="h-1.5 w-full bg-white/20" />
            <div className="h-1.5 w-3/4 bg-white/15" />
            <div className="mt-2 h-5 w-20 bg-[var(--brand-electric)] transition-colors duration-300 group-hover:bg-[var(--brand-electric-bright)]" />
          </div>
          <div className="grid h-20 grid-rows-2 gap-2">
            <div className="border border-[var(--brand-electric-bright)]/40 bg-[var(--brand-electric)]/10" />
            <div className="border border-white/10 bg-white/[0.03]" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "ecommerce") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-border bg-[var(--brand-navy-deep)] p-5 transition-colors duration-300 group-hover:border-white/20"
      >
        <div className="flex items-center justify-between pb-3">
          <span className="h-1.5 w-12 bg-white/20" />
          <span className="text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-white/35">
            CHECKOUT · ERP
          </span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between border p-2.5 transition-colors duration-300 ${
                idx === 1
                  ? "border-[var(--brand-violet-soft)]/50 bg-[var(--brand-violet)]/[0.08]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div
                className={`flex-1 ${
                  idx === 1
                    ? "bg-[linear-gradient(160deg,rgba(124,58,237,0.32),rgba(7,11,24,0.6))]"
                    : "bg-white/[0.06]"
                }`}
              />
              <div className="flex items-center justify-between pt-2.5">
                <div className="h-1.5 w-2/3 bg-white/45" />
                <div className="h-1.5 w-3 bg-[var(--brand-electric-bright)]/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "ai") {
    const nodeBase =
      "z-10 flex size-5 shrink-0 items-center justify-center rounded-full border bg-[var(--brand-navy-deep)]";
    return (
      <div
        aria-hidden="true"
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-border bg-[var(--brand-navy-deep)] p-5 transition-colors duration-300 group-hover:border-white/20"
      >
        <div className="flex items-center justify-end">
          <span className="text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-white/35">
            API · LLM · WORKFLOW
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative flex h-24 w-full max-w-[20rem] items-center justify-center px-3">
            <span className={`relative ${nodeBase} border-[var(--brand-electric-bright)]`}>
              <span className="size-1.5 rounded-full bg-[var(--brand-electric-bright)]" />
            </span>
            <div className="h-px flex-1 bg-white/20" />

            <div className="relative flex size-24 shrink-0 items-center justify-center">
              <div className="pointer-events-none absolute size-[3.375rem] rotate-45 border border-[var(--brand-violet-soft)]/55 transition-transform duration-700 ease-[var(--ease-out)] group-hover:rotate-[135deg]" />
              <span
                className={`absolute left-[calc(50%-2.375rem)] top-1/2 -translate-x-1/2 -translate-y-1/2 ${nodeBase} border-[var(--brand-electric-bright)]`}
              >
                <span className="size-1.5 rounded-full bg-[var(--brand-electric-bright)]" />
              </span>
              <span
                className={`absolute left-1/2 top-[calc(50%-2.375rem)] -translate-x-1/2 -translate-y-1/2 ${nodeBase} border-[var(--brand-violet-soft)]`}
              >
                <span className="size-1.5 rounded-full bg-[var(--brand-violet-soft)]" />
              </span>
              <span
                className={`absolute left-1/2 top-[calc(50%+2.375rem)] -translate-x-1/2 -translate-y-1/2 ${nodeBase} border-[var(--brand-violet)]`}
              >
                <span className="size-1.5 rounded-full bg-[var(--brand-violet)]" />
              </span>
              <span
                className={`absolute left-[calc(50%+2.375rem)] top-1/2 -translate-x-1/2 -translate-y-1/2 ${nodeBase} border-[var(--brand-electric-bright)]`}
              >
                <span className="size-1.5 rounded-full bg-[var(--brand-electric-bright)]" />
              </span>
            </div>

            <div className="h-px flex-1 bg-white/20" />
            <span className={`relative ${nodeBase} border-white/75`}>
              <span className="size-1.5 rounded-full bg-white" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-border bg-[var(--brand-navy-deep)] p-5 transition-colors duration-300 group-hover:border-white/20"
    >
      <div className="flex items-center justify-end pb-2.5">
        <span className="text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-white/35">
          API · PORTAL · CLOUD
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[4.75rem_1fr] gap-3.5">
        <div className="flex flex-col gap-2.5 border border-white/10 bg-white/[0.02] p-2.5">
          <div className="h-1.5 w-full bg-[var(--brand-electric-bright)]" />
          <div className="h-1.5 w-4/5 bg-white/18" />
          <div className="h-1.5 w-3/5 bg-white/14" />
          <div className="h-1.5 w-4/5 bg-white/12" />
        </div>
        <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3">
          <div className="flex h-14 items-end gap-2">
            {[36, 58, 44, 78, 62, 92, 70].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 transition-all duration-500 ease-[var(--ease-out)] ${
                  i === 5
                    ? "bg-[var(--brand-violet-soft)]"
                    : i % 2 === 0
                      ? "bg-[var(--brand-electric-bright)]/70"
                      : "bg-white/14"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2">
            <div className="h-1.5 w-20 bg-white/25" />
            <div className="h-1.5 w-10 bg-[var(--brand-electric-bright)]/75" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection({
  tag,
  title,
  description,
  items,
}: ServicesSectionProps) {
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
                02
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

        {/* Clean architectural 2x2 hairline grid — zero nested cards */}
        <div className="grid grid-cols-1 border-y border-border md:grid-cols-2">
          {items.map((item, index) => {
            const cellBorders = [
              index >= 1 ? "border-t border-border md:border-t-0" : "",
              index >= 2 ? "md:border-t md:border-border" : "",
              index % 2 === 1 ? "md:border-l md:border-border" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <BlurReveal
                key={item.id}
                as="article"
                delay={(index % 2) * 0.08}
                className={`group relative flex h-full flex-col gap-7 py-9 transition-colors duration-300 hover:bg-white/[0.02] md:p-9 lg:p-11 ${cellBorders}`}
              >
                <span
                  aria-hidden="true"
                  className="brand-rule pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[length:var(--text-label)] font-medium tabular-nums tracking-[var(--label-tracking)] text-[var(--brand-accent-ink)]">
                    {pad(index + 1)}
                  </span>
                  <span className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {item.subtitle}
                  </span>
                </div>

                <ServiceVisual id={item.id} />

                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-2.5 border-t border-border pt-6 sm:grid-cols-2">
                  {item.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-[length:var(--text-small)] text-foreground/82"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 shrink-0 bg-[var(--brand-violet-soft)]"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2">
                  <Link
                    to={`/contact?service=${encodeURIComponent(item.title)}`}
                    className="btn-link group/link text-foreground"
                  >
                    <span>{item.linkText}</span>
                    <ArrowUpRight
                      className="size-4 text-[var(--brand-accent-ink)] transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
