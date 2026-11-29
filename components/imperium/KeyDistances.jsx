import { KEY_DISTANCES, LOCATION_DISTANCES } from "@/lib/imperium";
import { GOLD, GOLD_DARK, MUTED, PAPER, STONE } from "@/components/imperium/theme";

export default function KeyDistances() {
  return (
    <section
      id="key-distances"
      className="scroll-mt-28 overflow-x-clip border-t border-[var(--imp-stone-deep)] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      style={{ backgroundColor: STONE }}
      aria-label="Key distances"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="max-w-2xl">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: GOLD_DARK }}
          >
            {KEY_DISTANCES.eyebrow}
          </p>
          <h2
            className="mt-3 text-[clamp(1.4rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--imp-ink)]"
            style={{ fontFamily: "var(--imp-display)" }}
          >
            Connected to what{" "}
            <em style={{ color: GOLD, fontStyle: "italic" }}>matters</em>.
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed sm:text-[14px]" style={{ color: MUTED }}>
            {KEY_DISTANCES.body}
          </p>
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-9 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5 lg:gap-4">
          {LOCATION_DISTANCES.map((item) => (
            <li
              key={item.id}
              className="flex min-h-[6.5rem] flex-col justify-between rounded-[0.9rem] px-3.5 py-3.5 sm:min-h-[7.25rem] sm:rounded-[1.05rem] sm:px-4 sm:py-4"
              style={{ backgroundColor: PAPER }}
            >
              <p className="text-[12px] leading-snug text-[var(--imp-ink)] sm:text-[13px]">
                {item.name}
              </p>
              <p
                className="mt-3 text-[clamp(1.15rem,3.5vw,1.45rem)] font-medium leading-none tracking-[-0.03em]"
                style={{ fontFamily: "var(--imp-display)", color: GOLD_DARK }}
              >
                {item.distance}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
