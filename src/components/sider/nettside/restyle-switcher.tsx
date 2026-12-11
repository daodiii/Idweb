"use client";

import { useEffect, useRef, useState } from "react";
import { MiniSite, TRADES } from "@/components/sider/nettside/mini-site";
import { useTrade } from "@/components/sider/nettside/trade-state";

/**
 * The restyle switcher: one example homepage, four trades. Picking a trade wipes the new dress over the old one (type, colours,
 * layout and picture change at once). Until the visitor picks, it moves on by itself every few seconds while it is on screen;
 * with reduced motion it stays put and swaps without the wipe. All four are in the markup, so it reads without script.
 */
export function RestyleSwitcher() {
  const { cur, pick } = useTrade();
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const curRef = useRef(cur);

  const go = (i: number) => {
    if (i === curRef.current) return;
    setPrev(curRef.current);
    curRef.current = i;
    pick(i);
  };

  useEffect(() => {
    if (!auto || !root.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.5 });
    io.observe(root.current);
    const t = window.setInterval(() => {
      if (!seen || document.hidden) return;
      const next = (curRef.current + 1) % TRADES.length;
      setPrev(curRef.current);
      curRef.current = next;
      pick(next);
    }, 4500);
    return () => {
      io.disconnect();
      window.clearInterval(t);
    };
  }, [auto, pick]);

  const t = TRADES[cur];
  return (
    <div className="nx-sw" ref={root}>
      <div className="nx-sw-pick" role="radiogroup" aria-label="Velg en bransje">
        {TRADES.map((tr, i) => (
          <button
            key={tr.id}
            type="button"
            role="radio"
            aria-checked={i === cur}
            className={i === cur ? "on" : undefined}
            onClick={() => {
              setAuto(false);
              go(i);
            }}
          >
            {tr.label}
          </button>
        ))}
      </div>
      <div className="nx-sw-stage">
        {TRADES.map((tr, i) => (
          <div key={tr.id} className={`nx-sw-layer${i === cur ? " on" : ""}${i === prev ? " was" : ""}`} aria-hidden={i !== cur}>
            <MiniSite trade={tr} />
          </div>
        ))}
      </div>
      <p className="nx-sw-note" aria-live={auto ? "off" : "polite"}>
        <b>{t.name}</b> {t.note} Bedriften er oppdiktet.
      </p>
    </div>
  );
}
