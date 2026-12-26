import { ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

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
        className="relative flex h-40 w-full flex-col justify-between overflow-hidden border border-border bg-[radial-gradient(120%_90%_at_80%_10%,color-mix(in_srgb,var(--brand-electric)_28%,transparent),var(--deep)_68%)] p-4"
      >
        <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-foreground/25" />
            <span className="size-2 rounded-full bg-foreground/25" />
            <span className="size-2 rounded-full bg-[var(--brand-electric-bright)]/80" />
          </div>
          <div className="h-1.5 w-20 bg-foreground/15" />
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-3 pt-3">
          <div className="flex flex-col gap-2">
            <div className="h-3 w-4/5 bg-foreground/85" />
            <div className="h-2 w-full bg-foreground/25" />
            <div className="h-2 w-3/4 bg-foreground/20" />
            <div className="mt-2 h-5 w-20 bg-[var(--brand-electric)]/85" />
          </div>
          <div className="grid grid-rows-2 gap-2">
            <div className="border border-[var(--brand-electric-bright)]/40 bg-[var(--brand-electric)]/15" />
            <div className="border border-border bg-foreground/5" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "ecommerce") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-40 w-full flex-col justify-between overflow-hidden border border-border bg-[radial-gradient(120%_95%_at_18%_15%,color-mix(in_srgb,var(--brand-violet)_26%,transparent),var(--deep)_70%)] p-4"
      >
        <div className="grid h-full grid-cols-3 gap-2.5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between border p-2.5 ${
                idx === 1
                  ? "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/14"
                  : "border-border bg-background/55"
              }`}
            >
              <div
                className={`h-12 w-full ${
                  idx === 1 ? "bg-[var(--brand-electric)]/30" : "bg-foreground/10"
                }`}
              />
              <div className="flex flex-col gap-1.5 pt-2">
                <div className="h-1.5 w-3/4 bg-foreground/55" />
                <div className="h-1.5 w-1/2 bg-foreground/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "ai") {
    const nodeBase =
      "z-10 flex size-5 shrink-0 items-center justify-center rounded-full border bg-[var(--deep)]";
    return (
      <div
        aria-hidden="true"
        className="relative flex h-40 w-full items-center justify-center overflow-hidden border border-border bg-[radial-gradient(120%_100%_at_50%_50%,color-mix(in_srgb,var(--brand-electric)_22%,transparent),color-mix(in_srgb,var(--brand-violet)_14%,transparent)_45%,var(--deep)_80%)] p-4"
      >
        <div className="relative flex h-24 w-full max-w-[20rem] items-center justify-center px-4">
          <span className={`relative ${nodeBase} border-[var(--brand-electric)]`}>
            <span className="size-1.5 rounded-full bg-[var(--brand-electric)]" />
          </span>
          <div className="h-px flex-1 bg-[linear-gradient(90deg,var(--brand-electric),var(--brand-electric-bright))]" />

          <div className="relative flex size-24 shrink-0 items-center justify-center">
            <div className="pointer-events-none absolute size-[3.375rem] rotate-45 border border-[var(--brand-violet-soft)]/75" />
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

          <div className="h-px flex-1 bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-electric-bright))]" />
          <span className={`relative ${nodeBase} border-[var(--brand-cloud)]`}>
            <span className="size-1.5 rounded-full bg-[var(--brand-cloud)]" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-40 w-full flex-col justify-between overflow-hidden border border-border bg-[radial-gradient(120%_95%_at_85%_85%,color-mix(in_srgb,var(--brand-electric)_24%,transparent),var(--deep)_68%)] p-4"
    >
      <div className="grid h-full grid-cols-[4.5rem_1fr] gap-3">
        <div className="flex flex-col gap-2 border border-border bg-background/55 p-2">
          <div className="h-2 w-full bg-[var(--brand-electric-bright)]/70" />
          <div className="h-1.5 w-4/5 bg-foreground/20" />
          <div className="h-1.5 w-3/5 bg-foreground/20" />
          <div className="h-1.5 w-4/5 bg-foreground/15" />
        </div>
        <div className="flex flex-col justify-between border border-border bg-background/55 p-3">
          <div className="flex items-end gap-2 h-16">
            {[38, 62, 46, 80, 68, 92, 74].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 ${
                  i === 5
                    ? "bg-[var(--brand-violet-soft)]/80"
                    : i % 2 === 0
                      ? "bg-[var(--brand-electric-bright)]/60"
                      : "bg-foreground/18"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <div className="h-1.5 w-20 bg-foreground/30" />
            <div className="h-1.5 w-10 bg-[var(--brand-electric-bright)]/60" />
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
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8 lg:gap-10">
        <div className="kit-card flex flex-col gap-5 p-6 lg:flex-row lg:items-end lg:justify-between lg:p-10">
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {items.map((item, index) => (
            <DepthTiltCard key={item.id} maxTilt={4} className="h-full">
              <BlurReveal
                as="article"
                delay={(index % 2) * 0.08}
                className="kit-card group flex h-full flex-col gap-6 p-6 transition-colors duration-300 hover:border-[var(--brand-electric-bright)]/55 lg:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-electric-bright)]">
                    {`[ ${pad(index + 1)} ]`}
                  </span>
                  <span className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-muted-foreground">
                    {item.subtitle}
                  </span>
                </div>

                <ServiceVisual id={item.id} />

                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-2 border-t border-border pt-5 sm:grid-cols-2">
                  {item.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/85"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 shrink-0 rounded-full bg-[var(--brand-violet-soft)]"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-border pt-4">
                  <a
                    href="#contact"
                    className="btn-link group/link inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-foreground"
                  >
                    <span>{item.linkText}</span>
                    <ArrowUpRight className="size-4 text-[var(--brand-electric-bright)] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" strokeWidth={1.6} />
                  </a>
                </div>
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
