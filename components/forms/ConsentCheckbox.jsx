"use client";

import Link from "next/link";
import { CONSENT_TEXT } from "@/lib/consent";

const TONE = {
  light: {
    label: "text-neutral-700",
    link: "font-medium text-neutral-950 underline underline-offset-2",
    box: "border-neutral-400 accent-[var(--gold-dark)]",
  },
  dark: {
    label: "text-white/90",
    link: "font-medium text-white underline underline-offset-2",
    box: "border-white/60 accent-[var(--gold)]",
  },
  imperium: {
    label: "text-[#3f3f3f]",
    link: "font-medium text-[var(--imp-ink)] underline underline-offset-2",
    box: "border-black/30 accent-[var(--imp-gold-dark)]",
  },
};

export default function ConsentCheckbox({
  id,
  checked,
  onChange,
  tone = "light",
  className = "",
}) {
  const styles = TONE[tone] || TONE.light;

  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-2.5 text-left ${className}`}
    >
      <input
        id={id}
        name="consent"
        type="checkbox"
        required
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className={`mt-[3px] h-4 w-4 shrink-0 rounded-[3px] border ${styles.box}`}
      />
      <span className={`text-[11px] leading-[1.55] sm:text-[12px] ${styles.label}`}>
        {CONSENT_TEXT}{" "}
        <Link
          href="/privacy-policy"
          className={styles.link}
          onClick={(event) => event.stopPropagation()}
        >
          Privacy Policy
        </Link>
      </span>
    </label>
  );
}
