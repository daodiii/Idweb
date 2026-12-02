"use client";

import { useState, useEffect, useCallback } from "react";

const CONSENT_KEY = "idweb-cookie-consent";

export type ConsentChoice = "all" | "necessary" | null;

/** Opens the cookie choice again, e.g. from «Informasjonskapsler» in the footer, so a choice can be changed. */
export function openCookieSettings() {
  window.dispatchEvent(new Event("cookie-settings"));
}

/** Read consent from localStorage (returns null if no choice made yet). */
export function getConsent(): ConsentChoice {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONSENT_KEY);
  if (stored === "all" || stored === "necessary") return stored;
  return null;
}

/** Cookie choice card, bottom right (A · Klar). */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    function reopen() {
      setExiting(false);
      setVisible(true);
    }
    window.addEventListener("cookie-settings", reopen);

    // Only show on its own if no consent choice has been made
    // Small delay so it doesn't flash on page load
    const timer = getConsent() ? undefined : setTimeout(() => setVisible(true), 1200);
    return () => {
      window.removeEventListener("cookie-settings", reopen);
      clearTimeout(timer);
    };
  }, []);

  const handleChoice = useCallback((choice: "all" | "necessary") => {
    localStorage.setItem(CONSENT_KEY, choice);

    // Dispatch a custom event so GoogleAnalytics component can react
    window.dispatchEvent(new CustomEvent("cookie-consent", { detail: choice }));

    // Animate out
    setExiting(true);
    setTimeout(() => setVisible(false), 400);
  }, []);

  if (!visible) return null;

  const ease = "cubic-bezier(0.23,1,0.32,1)";

  return (
    <div
      role="dialog"
      aria-label="Informasjonskapsler"
      aria-describedby="cookie-desc"
      className={`fixed inset-x-3 bottom-3 z-[90] font-[family-name:var(--font-jakarta)] sm:inset-x-auto sm:left-1/2 sm:w-[min(760px,calc(100vw-48px))] sm:-translate-x-1/2 ${
        exiting ? "animate-cookie-exit" : "animate-cookie-enter"
      }`}
    >
      {/* a slim bar along the bottom edge instead of a card, so it never sits over a heading or a form */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E7EC] bg-white px-4 py-3 text-[#131A3A] shadow-[0_1px_2px_rgba(19,26,58,0.06),0_18px_40px_-22px_rgba(19,26,58,0.35)] sm:flex-row sm:items-center sm:gap-5 sm:py-2.5 sm:pl-5 sm:pr-2.5">
        <p id="cookie-desc" className="text-sm leading-snug text-[#4B5170] sm:flex-1">
          <b className="font-semibold text-[#131A3A]">Informasjonskapsler:</b> vi ser hvordan siden blir brukt, hvis dere godtar.{" "}
          <a href="/personvern" className="font-medium text-[#04754E] underline decoration-[#04754E]/30 underline-offset-2 transition-colors hover:decoration-[#04754E]">
            Les mer
          </a>
        </p>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button type="button" onClick={() => handleChoice("necessary")} className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#D8DAE2] bg-white px-5 text-sm font-semibold text-[#131A3A] transition-[background-color,transform] duration-150 hover:bg-[#F1F1EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04754E] active:scale-[0.97]" style={{ transitionTimingFunction: ease }}>
            Avvis
          </button>
          <button type="button" onClick={() => handleChoice("all")} className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[#D8DAE2] bg-white px-5 text-sm font-semibold text-[#131A3A] transition-[background-color,transform] duration-150 hover:bg-[#F1F1EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04754E] active:scale-[0.97]" style={{ transitionTimingFunction: ease }}>
            Godta
          </button>
        </div>
      </div>
    </div>
  );
}
