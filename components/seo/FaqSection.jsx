import Reveal from "@/components/layout/Reveal";
import SectionEyebrow from "@/components/layout/SectionEyebrow";

export default function FaqSection({ faqs, title = "Frequently asked questions", eyebrow = "FAQs" }) {
  return (
    <section className="border-t border-black/10 bg-white px-5 py-14 sm:px-8 md:px-12 md:py-20 lg:px-14">
      <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-16">
        <Reveal>
          <SectionEyebrow className="mb-4">{eyebrow}</SectionEyebrow>
          <h2 className="type-heading text-[clamp(1.75rem,4vw,2.75rem)] text-[#0a0a0a]">{title}</h2>
        </Reveal>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5 sm:py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-[#0a0a0a] sm:text-[17px]">
                  {f.q}
                </h3>
                <span
                  aria-hidden
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/20 text-[14px] text-neutral-700 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-neutral-600 sm:text-[15px]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
