"use client";

import { useState } from "react";
import ScrollExpand from "@/components/home/ScrollExpand";
import { EXPAND, HOME } from "@/lib/brand";
import { submitLeadClient } from "@/lib/leads/clientSubmit";
import ConsentCheckbox from "@/components/forms/ConsentCheckbox";
import { CONSENT_ERROR } from "@/lib/consent";

export default function ExpandStory() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!consent) {
      setError(CONSENT_ERROR);
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      await submitLeadClient({
        email: email.trim(),
        project: "Lilasons RR Realty",
        sourceForm: "Promise subscribe",
        type: "subscribe",
        message: "Please add me to housing offers updates.",
        consent: true,
      });
      setStatus("success");
      setEmail("");
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setError(err?.message || "Could not subscribe. Please try again.");
    }
  };

  return (
    <section
      id="subscribe"
      className="relative z-10 bg-[#f7f7f7]"
      aria-label="Lilasons promise"
    >
      <ScrollExpand
        src={EXPAND.image}
        alt={EXPAND.alt}
        title={
          <>
            <span className="scroll-expand__title-kicker">{EXPAND.kicker}</span>
            <span className="scroll-expand__title-main">
              {EXPAND.titleLine1}
              <br />
              {EXPAND.titleLine2}
            </span>
          </>
        }
        scrollHint={EXPAND.hint}
        enabled
        startWidth={40}
        startHeight={54}
        startRadius={20}
        endRadius={0}
        mediaZoom={1.26}
        scrollDistance={1.85}
        holdDistance={0.7}
        scrub={0.38}
        overlayScrim={0.58}
      >
        <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <p className="type-label mb-3 text-[11px] text-white/85 sm:text-[12px]">
            {EXPAND.overlayEyebrow}
          </p>
          <h2 className="type-heading whitespace-pre-line text-[26px] text-white sm:text-[36px] md:text-[44px] lg:text-[50px]">
            {`${EXPAND.overlayTitle}\n${EXPAND.overlayTitle2}`}
          </h2>
          <p
            className="mt-4 max-w-[38ch] text-[13px] font-medium leading-[1.65] tracking-[-0.01em] text-white sm:mt-5 sm:text-[15px] md:text-[16px]"
            style={{ textShadow: "0 1px 18px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.35)" }}
          >
            {EXPAND.overlayBody}
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-7 flex w-full max-w-md flex-col items-stretch gap-3 sm:mt-8"
          >
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-center">
              <label className="sr-only" htmlFor="promise-subscribe-email">
                {HOME.subscribePlaceholder}
              </label>
              <input
                id="promise-subscribe-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={HOME.subscribePlaceholder}
                className="h-12 w-full rounded-full border border-white/35 bg-white/95 px-5 text-[14px] text-neutral-950 outline-none backdrop-blur-sm transition-colors placeholder:text-neutral-500 focus:border-white sm:max-w-[16rem]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="type-button btn-pill btn-shine btn-solid shrink-0 disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : HOME.subscribeCta}
              </button>
            </div>
            <ConsentCheckbox
              id="promise-subscribe-consent"
              checked={consent}
              onChange={setConsent}
              tone="dark"
            />
          </form>
          {status === "success" ? (
            <p className="mt-3 text-[12px] text-white/85 sm:text-[13px]">
              You&apos;re on the list — thank you.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="mt-3 text-[12px] text-red-200 sm:text-[13px]">{error}</p>
          ) : null}
        </div>
      </ScrollExpand>
    </section>
  );
}
