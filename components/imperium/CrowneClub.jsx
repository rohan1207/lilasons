"use client";

import { useState } from "react";
import { CROWNE_CLUB } from "@/lib/imperium";
import { GOLD, GOLD_DARK, INK, MUTED, PAPER, STONE } from "@/components/imperium/theme";

export default function CrowneClub() {
  const [activeId, setActiveId] = useState(CROWNE_CLUB.groups[0].id);
  const active = CROWNE_CLUB.groups.find((g) => g.id === activeId) || CROWNE_CLUB.groups[0];

  return (
    <section
      id="crowne-club"
      className="scroll-mt-28 overflow-x-clip border-t border-[var(--imp-stone-deep)]"
      style={{ backgroundColor: PAPER }}
      aria-label="The Crowne Club"
    >
      {/* Intro */}
      <div className="relative overflow-hidden" style={{ backgroundColor: INK }}>
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CROWNE_CLUB.heroImage}
            alt=""
            className="h-full w-full object-cover opacity-50"
            draggable={false}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" aria-hidden />
        </div>
        <div className="relative z-[1] mx-auto max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
            {CROWNE_CLUB.eyebrow}
          </p>
          <h2
            className="mt-3 max-w-[16ch] text-[clamp(1.55rem,5vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white"
            style={{ fontFamily: "var(--imp-display)" }}
          >
            Rooftop recreations for{" "}
            <em style={{ color: GOLD, fontStyle: "italic" }}>members</em>.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[13px] leading-relaxed text-white/75 sm:text-[15px]">
            {CROWNE_CLUB.body}
          </p>
        </div>
      </div>

      {/* Tabs + detail */}
      <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div
          className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Crowne Club categories"
        >
          {CROWNE_CLUB.groups.map((group) => {
            const isActive = group.id === active.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(group.id)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition sm:px-4 sm:text-[12px] ${
                  isActive
                    ? "text-white"
                    : "bg-white text-[var(--imp-ink)] ring-1 ring-black/10 hover:ring-black/20"
                }`}
                style={isActive ? { backgroundColor: GOLD_DARK } : undefined}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid items-stretch gap-4 sm:mt-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="relative min-h-[220px] overflow-hidden rounded-[1rem] sm:min-h-[300px] sm:rounded-[1.25rem] lg:min-h-[420px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={active.id}
              src={active.image}
              alt={active.alt}
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
          </div>

          <div
            className="flex flex-col rounded-[1rem] px-4 py-5 sm:rounded-[1.25rem] sm:px-6 sm:py-7"
            style={{ backgroundColor: STONE }}
          >
            <h3
              className="text-[clamp(1.2rem,3.5vw,1.7rem)] font-medium leading-tight tracking-[-0.02em] text-[var(--imp-ink)]"
              style={{ fontFamily: "var(--imp-display)" }}
            >
              {active.title}
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-2.5">
              {active.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: GOLD_DARK }}
                    aria-hidden
                  />
                  <span className="text-[13px] leading-snug sm:text-[14px]" style={{ color: MUTED }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
