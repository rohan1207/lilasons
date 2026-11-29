import { CORRIDOR } from "@/lib/imperium";
import { GOLD, GOLD_DARK, MUTED, PAPER } from "@/components/imperium/theme";

export default function Corridor() {
  return (
    <section
      id="corridor"
      className="scroll-mt-28 overflow-x-clip border-t border-[var(--imp-stone-deep)]"
      style={{ backgroundColor: PAPER }}
      aria-label="Jalna Road corridor"
    >
      <div className="mx-auto grid max-w-[1500px] items-stretch lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:min-h-[520px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CORRIDOR.image}
            alt={CORRIDOR.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent lg:bg-gradient-to-r"
            aria-hidden
          />
          <p
            className="absolute bottom-5 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:bottom-7 sm:left-7"
          >
            {CORRIDOR.eyebrow}
          </p>
        </div>

        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <h2
            className="max-w-[18ch] text-[clamp(1.45rem,4.8vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--imp-ink)]"
            style={{ fontFamily: "var(--imp-display)" }}
          >
            At the centre of the city’s most{" "}
            <em style={{ color: GOLD, fontStyle: "italic" }}>coveted location</em>.
          </h2>

          <ul className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
            {CORRIDOR.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span
                  className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: GOLD_DARK }}
                  aria-hidden
                />
                <span className="text-[13px] leading-snug sm:text-[14px]" style={{ color: MUTED }}>
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
