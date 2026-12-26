import { Compass, Cpu, Handshake, ShieldCheck } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type PillarItem = {
  id: string;
  title: string;
  description: string;
};

type WhyJoauraSectionProps = {
  tag: string;
  title: string;
  description: string;
  items: PillarItem[];
};

const pad = (n: number) => String(n).padStart(2, "0");

const ICONS: Record<string, typeof Compass> = {
  strategy: Compass,
  execution: ShieldCheck,
  innovation: Cpu,
  partnership: Handshake,
};

export default function WhyJoauraSection({
  tag,
  title,
  description,
  items,
}: WhyJoauraSectionProps) {
  return (
    <section
      data-drift="galaxy"
      aria-label={tag}
      className="relative py-[var(--section-space)] text-foreground"
    >
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col overflow-hidden">
        <div className="flex flex-col gap-5 border-b border-border p-6 lg:flex-row lg:items-end lg:justify-between lg:p-10">
          <div className="flex flex-col gap-4">
            <BlurReveal
              as="p"
              className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[var(--brand-violet-soft)]"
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

        <div className="grid grid-cols-1 md:grid-cols-2">
          {items.map((item, index) => {
            const Icon = ICONS[item.id] ?? Compass;
            const accentViolet = index === 1 || index === 2;
            const borderClasses = [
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
                className={`group flex flex-col gap-5 p-6 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--brand-electric)_6%,transparent)] lg:p-10 ${borderClasses}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex size-10 items-center justify-center border ${
                      accentViolet
                        ? "border-[var(--brand-violet)]/50 bg-[var(--brand-violet)]/14 text-[var(--brand-violet-soft)]"
                        : "border-[var(--brand-electric-bright)]/45 bg-[var(--brand-electric)]/14 text-[var(--brand-electric-bright)]"
                    }`}
                  >
                    <Icon className="size-4.5" strokeWidth={1.6} />
                  </div>
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-muted-foreground">
                    {`[ ${pad(index + 1)} ]`}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <h3 className="text-[length:var(--text-h3)] font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
