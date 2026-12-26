import type { PortfolioMockupType } from "@/utils/workContent";

export default function WorkPortfolioMockup({ type }: { type: PortfolioMockupType }) {
  if (type === "legal") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-24 bg-white/85" />
          <div className="flex items-center gap-4">
            <div className="h-1.5 w-8 bg-white/25" />
            <div className="h-1.5 w-8 bg-white/25" />
            <div className="h-4 w-14 bg-[var(--brand-electric)]/90" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.4fr_1fr] items-center gap-6 pt-5">
          <div className="flex flex-col gap-3">
            <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]" />
            <div className="h-4 w-full bg-white/90" />
            <div className="h-4 w-4/5 bg-white/75" />
            <div className="mt-1 h-1.5 w-11/12 bg-white/20" />
            <div className="mt-3 flex gap-2.5">
              <div className="h-6 w-20 bg-[var(--brand-electric)]" />
              <div className="h-6 w-16 border border-white/25" />
            </div>
          </div>
          <div className="flex h-full flex-col justify-between border border-white/10 bg-white/[0.02] p-4">
            <div className="h-1.5 w-14 bg-white/30" />
            <div className="grid gap-2.5">
              <div className="h-5 border border-white/10 bg-white/[0.03]" />
              <div className="h-5 border border-white/10 bg-white/[0.03]" />
              <div className="h-5 border border-[var(--brand-violet-soft)]/50 bg-[var(--brand-violet)]/15" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "commerce") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-20 bg-white/85" />
          <div className="flex items-center gap-2.5">
            <div className="h-4 w-16 border border-white/15" />
            <div className="size-4 bg-[var(--brand-electric-bright)]" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3.5 pt-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between border p-2.5 ${
                idx === 1
                  ? "border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/[0.06]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div
                className={`flex-1 ${
                  idx === 0
                    ? "bg-[linear-gradient(155deg,rgba(37,99,235,0.28),rgba(7,11,24,0.85))]"
                    : idx === 1
                      ? "bg-[linear-gradient(155deg,rgba(124,58,237,0.34),rgba(7,11,24,0.85))]"
                      : "bg-white/[0.06]"
                }`}
              />
              <div className="mt-3 flex items-center justify-between">
                <div className="h-1.5 w-10 bg-white/55" />
                <div className="h-1.5 w-5 bg-[var(--brand-electric-bright)]/80" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "automation") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-28 bg-white/85" />
          <div className="h-1.5 w-14 bg-[var(--brand-violet-soft)]/80" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 pt-4">
          {[
            { label: "RFP / PDF", accent: "border-white/15 bg-white/[0.02]" },
            { label: "AI Extract", accent: "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/14" },
            { label: "Team Review", accent: "border-[var(--brand-electric-bright)]/55 bg-[var(--brand-electric)]/14" },
          ].map((node, i) => (
            <div key={node.label} className="contents">
              {i > 0 && <div className="h-px w-4 bg-white/25" />}
              <div className={`flex h-24 flex-col justify-between border p-3 ${node.accent}`}>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-white/85">
                  {node.label}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="h-1.5 w-full bg-white/20" />
                  <div className="h-1.5 w-2/3 bg-white/12" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "realestate") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="h-2 w-24 bg-white/85" />
            <div className="h-1.5 w-10 bg-white/20" />
          </div>
          <div className="h-4 w-16 border border-[var(--brand-electric-bright)]/60 bg-[var(--brand-electric)]/15" />
        </div>
        <div className="grid flex-1 grid-cols-[1.35fr_1fr] gap-4 pt-5">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((unit) => (
              <div
                key={unit}
                className={`flex flex-col justify-between border p-2.5 ${
                  unit === 1
                    ? "border-[var(--brand-electric-bright)]/70 bg-[var(--brand-electric)]/20"
                    : unit === 4
                      ? "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/16"
                      : "border-white/10 bg-white/[0.025]"
                }`}
              >
                <div className="h-1.5 w-6 bg-white/40" />
                <div className="h-1 w-full bg-white/18" />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3.5">
            <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]/80" />
            <div className="flex flex-col gap-2">
              <div className="h-2 w-full bg-white/25" />
              <div className="h-2 w-3/4 bg-white/16" />
              <div className="h-5 w-full bg-[var(--brand-electric)]/80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "beauty") {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="h-2 w-20 bg-white/85" />
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-10 bg-white/25" />
            <div className="h-4 w-14 bg-[var(--brand-violet)]/85" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1.15fr_1fr] gap-3 pt-5">
          {[0, 1, 2].map((panel) => (
            <div
              key={panel}
              className={`flex flex-col justify-between border p-3 ${
                panel === 1
                  ? "border-[var(--brand-violet-soft)]/55 bg-[linear-gradient(160deg,rgba(124,58,237,0.32),rgba(7,11,24,0.85))]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div
                className={`flex-1 ${
                  panel === 1 ? "bg-white/[0.09]" : "bg-white/[0.04]"
                }`}
              />
              <div className="mt-3 flex flex-col gap-1.5">
                <div className="h-1.5 w-4/5 bg-white/55" />
                <div className="h-1.5 w-1/2 bg-[var(--brand-violet-soft)]/80" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[var(--brand-navy-deep)] p-6 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
          <div className="h-2 w-24 bg-white/85" />
        </div>
        <div className="h-1.5 w-14 bg-white/20" />
      </div>
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-4 pt-5">
        <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3.5">
          {[0.82, 0.58, 0.9].map((w, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div
                className={`size-2 rounded-full ${
                  idx === 1 ? "bg-[var(--brand-violet-soft)]" : "bg-[var(--brand-electric-bright)]"
                }`}
              />
              <div style={{ width: `${w * 100}%` }} className="h-1.5 bg-white/25" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3.5">
          <div className="h-1.5 w-16 bg-white/30" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2, 3, 4, 5].map((cell) => (
              <div
                key={cell}
                className={`h-7 border ${
                  cell === 2
                    ? "border-[var(--brand-electric-bright)]/70 bg-[var(--brand-electric)]/25"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
