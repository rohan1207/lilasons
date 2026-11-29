import { OVERVIEW } from "@/lib/imperium";
import { INK } from "@/components/imperium/theme";

export default function AirportRunway() {
  return (
    <section
      id="airport-runway"
      className="relative scroll-mt-28 min-h-[220px] overflow-hidden sm:min-h-[260px] lg:min-h-[300px]"
      style={{ backgroundColor: INK }}
      aria-label="Airport connectivity"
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
    </section>
  );
}
