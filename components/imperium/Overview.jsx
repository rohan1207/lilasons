import { OVERVIEW } from "@/lib/imperium";
import { GOLD, GOLD_DARK, INK, MUTED, PAPER } from "@/components/imperium/theme";

export default function Overview() {
  return (
    <section
      id="overview"
      className="scroll-mt-28 overflow-x-clip border-t border-[var(--imp-stone-deep)]"
      style={{ backgroundColor: PAPER }}
      aria-label="Overview"
    >
      <div className="mx-auto grid max-w-[1500px] items-stretch lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-14">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: GOLD_DARK }}
          >
            {OVERVIEW.eyebrow}
          </p>
          <h2
            className="mt-3 max-w-[18ch] text-[clamp(1.55rem,5.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--imp-ink)]"
            style={{ fontFamily: "var(--imp-display)" }}
          >
            Limited edition office spaces. For{" "}
            <em style={{ color: GOLD, fontStyle: "italic" }}>unlimited ambitions</em>.
          </h2>
          <p className="mt-4 max-w-[38ch] text-[14px] leading-relaxed sm:mt-5 sm:text-[15px]" style={{ color: MUTED }}>
            {OVERVIEW.body}
          </p>

          <div
            className="mt-7 inline-flex w-fit flex-col rounded-[1rem] px-5 py-4 sm:mt-8 sm:px-6 sm:py-5"
            style={{ backgroundColor: GOLD_DARK }}
          >
            <p
              className="text-[clamp(2.4rem,8vw,3.4rem)] font-medium leading-none tracking-[-0.04em] text-white"
              style={{ fontFamily: "var(--imp-display)" }}
            >
              {OVERVIEW.metric.value}
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
              {OVERVIEW.metric.label}
            </p>
          </div>
        </div>

        <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={OVERVIEW.image}
            alt={OVERVIEW.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-l"
            aria-hidden
          />
        </div>
      </div>

      {/* Airport connectivity strip */}
      <div
        className="relative min-h-[220px] overflow-hidden sm:min-h-[260px] lg:min-h-[300px]"
        style={{ backgroundColor: INK }}
      >
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${OVERVIEW.airportImage}?v=2`}
            alt=""
            className="h-full w-full object-cover object-center opacity-55"
            draggable={false}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" aria-hidden />
        </div>
        <div className="relative z-[1] mx-auto flex min-h-[220px] max-w-[1500px] flex-col justify-end gap-3 px-5 py-12 sm:min-h-[260px] sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-8 sm:py-14 lg:min-h-[300px] lg:px-12 lg:py-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              {OVERVIEW.airportKicker}
            </p>
            <h3
              className="mt-2 max-w-[16ch] text-[clamp(1.35rem,4.5vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--imp-display)" }}
            >
              {OVERVIEW.airportTitle}
            </h3>
          </div>
          <p className="max-w-[32ch] text-[13px] leading-relaxed text-white/75 sm:text-right sm:text-[14px]">
            Boutique offices and premium retail on the airport corridor — arrival without the city crawl.
          </p>
        </div>
      </div>
    </section>
  );
}
