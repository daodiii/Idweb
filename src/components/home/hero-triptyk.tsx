"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PANELER = [
  { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%", tittel: "Nettside", mer: "og nettbutikk" },
  { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%", tittel: "Booking", mer: "og kundeportal" },
  { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%", tittel: "AI", mer: "og synlighet" },
] as const;

const BRED = 56; // the open panel's share of the width, in %; the other two split the rest
const SMAL = (100 - BRED) / 2;
const GAP = 3; // px of dark ground between panels

/**
 * «triptyk» hero: three photographs side by side, each standing for a group of services. One panel stands open and the
 * other two narrow; every few seconds the next one opens (clip-path, so nothing reflows), and hovering, focusing or
 * clicking a panel's label opens that one and stops the cycle. Reduced motion: no cycle and no transition.
 */
export function HeroTriptyk() {
  const [apen, setApen] = useState(0);
  const [hover, setHover] = useState(false);
  const [valgt, setValgt] = useState(false); // a click or keyboard focus stops the cycle for good
  const holdt = hover || valgt;

  useEffect(() => {
    if (holdt || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setApen((i) => (i + 1) % PANELER.length), 5200);
    return () => clearInterval(t);
  }, [holdt]);

  const bredder = PANELER.map((_, i) => (i === apen ? BRED : SMAL));
  const venstre = bredder.map((_, i) => bredder.slice(0, i).reduce((a, b) => a + b, 0));

  return (
    <>
      <div className="hft-pics" aria-hidden="true">
        {PANELER.map((p, i) => {
          const l = venstre[i];
          const r = 100 - l - bredder[i];
          const midt = l + bredder[i] / 2;
          return (
            <div
              key={p.src}
              className={`hft-pic${i === apen ? " on" : ""}`}
              style={{
                clipPath: `inset(0 calc(${r}% + ${i < 2 ? GAP / 2 : 0}px) 0 calc(${l}% + ${i > 0 ? GAP / 2 : 0}px))`,
              }}
            >
              <div className="hft-shift" style={{ transform: `translateX(${(midt - 50).toFixed(2)}%)` }}>
                <Image src={p.src} alt="" fill sizes="100vw" priority={i === 0} quality={82} style={{ objectPosition: p.position }} />
              </div>
            </div>
          );
        })}
        <div className="hft-scrim" />
      </div>
      <div className="hft-labels" role="group" aria-label="Hva vi lager" onMouseLeave={() => setHover(false)}>
        {PANELER.map((p, i) => (
          <button
            key={p.tittel}
            type="button"
            aria-pressed={i === apen}
            style={{ transform: `translateX(${venstre[i]}cqw)` }}
            onMouseEnter={() => {
              setHover(true);
              setApen(i);
            }}
            onFocus={() => {
              setValgt(true);
              setApen(i);
            }}
            onClick={() => {
              setValgt(true);
              setApen(i);
            }}
          >
            <span className="hft-nr">0{i + 1}</span>
            <span className="hft-t">{p.tittel}</span>
            <span className="hft-mer">{p.mer}</span>
          </button>
        ))}
      </div>
    </>
  );
}
