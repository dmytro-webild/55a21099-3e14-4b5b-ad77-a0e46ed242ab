import type { IndustrySectorId } from "@/utils/industriesContent";

type IndustryMotifVisualProps = {
  id: IndustrySectorId;
  surface: "dark" | "light";
};

export default function IndustryMotifVisual({ id, surface }: IndustryMotifVisualProps) {
  const isLight = surface === "light";
  const frameClass = isLight
    ? "border-[var(--brand-navy)]/12 bg-[var(--brand-navy-deep)]"
    : "border-white/12 bg-[var(--brand-navy-deep)]";

  if (id === "professional-services") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="h-2 w-24 bg-white/80" />
          <div className="flex gap-2">
            <div className="h-1.5 w-8 bg-white/25" />
            <div className="h-1.5 w-8 bg-[var(--brand-electric-bright)]" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-4 pt-4">
          <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3">
            <div className="h-1.5 w-16 bg-[var(--brand-electric-bright)]/80" />
            <div className="flex flex-col gap-1.5">
              <div className="h-2 w-full bg-white/30" />
              <div className="h-2 w-4/5 bg-white/20" />
              <div className="h-2 w-2/3 bg-white/15" />
            </div>
          </div>
          <div className="flex flex-col justify-between border border-[var(--brand-violet-soft)]/40 bg-[var(--brand-violet)]/[0.09] p-3">
            <div className="size-4 border border-[var(--brand-violet-soft)]/70" />
            <div className="flex flex-col gap-1.5">
              <div className="h-1.5 w-full bg-white/35" />
              <div className="h-1.5 w-3/4 bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "real-estate") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-20 bg-white/80" />
            <div className="h-2 w-10 bg-white/15" />
          </div>
          <div className="h-1.5 w-12 bg-[var(--brand-electric-bright)]" />
        </div>
        <div className="grid flex-1 grid-cols-4 gap-2 pt-4">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <div
              key={idx}
              className={`border ${
                idx === 2 || idx === 5
                  ? "border-[var(--brand-electric-bright)]/70 bg-[var(--brand-electric)]/22"
                  : idx === 1
                    ? "border-[var(--brand-violet-soft)]/55 bg-[var(--brand-violet)]/16"
                    : "border-white/10 bg-white/[0.03]"
              }`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="h-1.5 w-24 bg-white/25" />
          <div className="h-1.5 w-14 bg-[var(--brand-violet-soft)]/75" />
        </div>
      </div>
    );
  }

  if (id === "restaurants") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="h-2 w-20 bg-white/80" />
          <div className="h-4 w-16 bg-[var(--brand-electric)]/80" />
        </div>
        <div className="grid flex-1 grid-cols-[1.35fr_1fr] gap-4 pt-4">
          <div className="flex flex-col justify-between">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="h-1.5 w-24 bg-white/40" />
                <div className="h-1.5 w-8 bg-white/20" />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between border border-[var(--brand-violet-soft)]/45 bg-[var(--brand-violet)]/[0.08] p-3">
            <div className="h-1.5 w-12 bg-[var(--brand-violet-soft)]" />
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((slot) => (
                <div
                  key={slot}
                  className={`h-4 border ${
                    slot === 4
                      ? "border-[var(--brand-electric-bright)] bg-[var(--brand-electric)]/30"
                      : "border-white/12 bg-white/[0.03]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "construction-renovation") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="h-2 w-24 bg-white/80" />
          <div className="h-1.5 w-16 bg-[var(--brand-violet-soft)]/80" />
        </div>
        <div className="flex flex-1 items-center gap-2 pt-3">
          {[
            { label: "RFP", style: "border-white/18 bg-white/[0.02]" },
            { label: "PARSE", style: "border-[var(--brand-violet-soft)]/60 bg-[var(--brand-violet)]/14" },
            { label: "QUOTE", style: "border-[var(--brand-electric-bright)]/60 bg-[var(--brand-electric)]/14" },
          ].map((node, i) => (
            <div key={node.label} className="contents">
              {i > 0 && <div className="h-px w-4 shrink-0 bg-white/25" />}
              <div className={`flex h-20 flex-1 flex-col justify-between border p-2.5 ${node.style}`}>
                <span className="text-[0.5625rem] font-medium tracking-[0.12em] text-white/85">
                  {node.label}
                </span>
                <div className="flex flex-col gap-1">
                  <div className="h-1 w-full bg-white/25" />
                  <div className="h-1 w-2/3 bg-white/15" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "healthcare") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-[var(--brand-electric-bright)]" />
            <div className="h-2 w-24 bg-white/80" />
          </div>
          <div className="h-1.5 w-12 bg-white/25" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1.15fr] gap-4 pt-4">
          <div className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-3">
            {[0.8, 0.55, 0.92].map((w, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div
                  className={`size-2 rounded-full ${
                    idx === 1 ? "bg-[var(--brand-violet-soft)]" : "bg-[var(--brand-electric-bright)]"
                  }`}
                />
                <div style={{ width: `${w * 100}%` }} className="h-1.5 bg-white/30" />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between border border-[var(--brand-electric-bright)]/40 bg-[var(--brand-electric)]/[0.08] p-3">
            <div className="h-1.5 w-14 bg-white/60" />
            <div className="grid gap-1.5">
              <div className="h-3 border border-white/15 bg-white/[0.04]" />
              <div className="h-3 border border-white/15 bg-white/[0.04]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "beauty") {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="h-2 w-20 bg-white/85" />
          <div className="h-1.5 w-16 bg-[var(--brand-violet-soft)]/80" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1.1fr_1fr] gap-2.5 pt-4">
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              className={`flex flex-col justify-between border p-2.5 ${
                col === 1
                  ? "border-[var(--brand-violet-soft)]/55 bg-[linear-gradient(160deg,rgba(124,58,237,0.28),rgba(7,11,24,0.85))]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div className={`h-10 w-full ${col === 1 ? "bg-white/12" : "bg-white/[0.05]"}`} />
              <div className="flex flex-col gap-1.5 pt-2">
                <div className="h-1.5 w-4/5 bg-white/50" />
                <div className="h-1.5 w-1/2 bg-[var(--brand-electric-bright)]/70" />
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
      className={`relative flex h-44 w-full flex-col justify-between overflow-hidden border p-5 ${frameClass}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="h-2 w-20 bg-white/80" />
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-14 border border-white/18" />
          <div className="size-3.5 bg-[var(--brand-electric-bright)]" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5 pt-4">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className={`flex flex-col justify-between border p-2.5 ${
              idx === 1
                ? "border-[var(--brand-violet-soft)]/50 bg-[var(--brand-violet)]/[0.09]"
                : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <div
              className={`h-12 w-full ${
                idx === 0
                  ? "bg-[linear-gradient(155deg,rgba(37,99,235,0.28),rgba(7,11,24,0.85))]"
                  : idx === 1
                    ? "bg-[linear-gradient(155deg,rgba(124,58,237,0.34),rgba(7,11,24,0.85))]"
                    : "bg-white/[0.06]"
              }`}
            />
            <div className="mt-2 flex items-center justify-between">
              <div className="h-1.5 w-10 bg-white/45" />
              <div className="h-1.5 w-4 bg-[var(--brand-electric-bright)]/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
