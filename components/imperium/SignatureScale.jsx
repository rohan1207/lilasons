import { SIGNATURE } from "@/lib/imperium";
import { GOLD, GOLD_DARK, MUTED, PAPER, STONE } from "@/components/imperium/theme";

export default function SignatureScale() {
  return (
    <section
      id="signature"
      className="scroll-mt-28 overflow-x-clip border-t border-[var(--imp-stone-deep)]"
      style={{ backgroundColor: STONE }}
      aria-label="Signature scale"
    >
      <div className="mx-auto max-w-[1500px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.2em]"
          style={{ color: GOLD_DARK }}
        >
          {SIGNATURE.eyebrow}
        </p>
        <h2
          className="mt-3 max-w-[18ch] text-[clamp(1.5rem,5vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--imp-ink)]"
          style={{ fontFamily: "var(--imp-display)" }}
        >
          A façade that{" "}
          <em style={{ color: GOLD, fontStyle: "italic" }}>commands attention</em>.
        </h2>
      </div>

      <div className="mx-auto mt-6 max-w-[1500px] px-5 sm:mt-8 sm:px-8 lg:mt-10 lg:px-12">
        <div className="overflow-hidden rounded-[1rem] sm:rounded-[1.25rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIGNATURE.facadeImage}
            alt={SIGNATURE.facadeAlt}
            className="aspect-[16/9] h-auto w-full object-cover sm:aspect-[21/9]"
            draggable={false}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-3 px-5 py-6 sm:grid-cols-2 sm:gap-4 sm:px-8 sm:py-8 lg:grid-cols-4 lg:gap-5 lg:px-12 lg:py-10">
        {SIGNATURE.cards.map((card) => (
          <article
            key={card.id}
            className="group overflow-hidden rounded-[1rem] bg-white shadow-[0_18px_40px_-28px_rgba(10,10,10,0.35)] ring-1 ring-black/[0.04] sm:rounded-[1.15rem]"
            style={{ backgroundColor: PAPER }}
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={card.alt}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                draggable={false}
              />
            </div>
            <div className="px-4 py-4 sm:px-5 sm:py-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: GOLD_DARK }}>
                {card.title}
              </p>
              <p
                className="mt-2 text-[clamp(1.35rem,3.5vw,1.75rem)] font-medium leading-none tracking-[-0.03em] text-[var(--imp-ink)]"
                style={{ fontFamily: "var(--imp-display)" }}
              >
                {card.value}
              </p>
              <p className="mt-1.5 text-[12px] uppercase tracking-[0.08em]" style={{ color: MUTED }}>
                {card.label}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
