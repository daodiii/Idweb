"use client";

import { useEffect } from "react";

/**
 * «ordene» hero: feeds scroll progress through the section (0 at its top, 1 when its sticky stage is about to leave)
 * into --p on the section (plus --q, the opening, and --fade for the small words), and sets .is-open once the
 * photograph is fully open so the words turn light over it.
 * With reduced motion it does nothing and the CSS shows the still, closed state.
 */
export function HeroScrollOpen() {
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>(".hf-ordene");
    if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const room = Math.max(1, r.height - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / room));
      // the photograph is fully open at 72 % of the run; the small words leave before it covers them and return,
      // light, once it is open (--fade), and the big words turn light at the same moment (.is-open)
      const q = Math.min(1, p / 0.72);
      const fade = p < 0.5 ? Math.max(0, 1 - p / 0.18) : Math.min(1, Math.max(0, (p - 0.76) / 0.16));
      sec.style.setProperty("--p", p.toFixed(4));
      sec.style.setProperty("--q", q.toFixed(4));
      sec.style.setProperty("--fade", fade.toFixed(3));
      sec.classList.toggle("is-open", q >= 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
