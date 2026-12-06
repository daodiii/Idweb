"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BILDER = [
  { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%", tittel: "Nettside", mer: "og nettbutikk" },
  { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%", tittel: "Booking", mer: "og kundeportal" },
  { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%", tittel: "AI", mer: "og synlighet" },
] as const;

export type RullMode = "rull" | "skyv" | "vindu";

/** How long each photograph stands before the next comes in (ms); the CSS progress bar runs for the same time. */
export const HOLD = 5500;

/**
 * Self-running heroes (G «rull», H «skyv», I «vindu»): one photograph fills the hero; every few seconds the next one
 * comes in over it on its own, and the page scrolls normally the whole time. The three labels at the foot show which
 * photograph is up and how long until the next; clicking one jumps there. How a photograph comes in is CSS
 * (a-klar-hero.css): «rull» rises from below like a blind, «skyv» widens from a strip at the right edge, «vindu» grows
 * from a framed window. Classes: .on (coming in / standing), .forrige (the one it covers), .neste (waiting: the strip
 * or the window). With reduced motion it never changes by itself; the labels still switch, without the motion.
 */
export function HeroRull({ mode }: { mode: RullMode }) {
  const [na, setNa] = useState(0);
  const [forrige, setForrige] = useState<number | null>(null);
  const [runde, setRunde] = useState(0); // restarts the timer and the progress bar after a click

  const ga = (i: number) => {
    setForrige(na);
    setNa(i);
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setForrige(na);
      setNa((na + 1) % BILDER.length);
    }, HOLD);
    return () => clearTimeout(t);
  }, [na, runde]);

  const neste = (na + 1) % BILDER.length;

  return (
    <>
      <div className={`hfr-pics hfr-${mode}`} aria-hidden="true">
        {BILDER.map((b, i) => {
          const rolle = i === na ? (forrige === null ? " on forste" : " on") : i === forrige ? " forrige" : i === neste ? " neste" : "";
          return (
            <div key={b.src} className={`hfr-pic${rolle}`}>
              <div className="hfr-in">
                <Image src={b.src} alt="" fill sizes="100vw" priority={i === 0} quality={82} style={{ objectPosition: b.position }} />
              </div>
            </div>
          );
        })}
        <div className="hfr-scrim" />
      </div>
      <div className="hfr-labels wrap" role="group" aria-label="Hva vi lager">
        {BILDER.map((b, i) => (
          <button
            key={b.tittel}
            type="button"
            aria-pressed={i === na}
            onClick={() => {
              if (i !== na) ga(i);
              setRunde((r) => r + 1);
            }}
          >
            <span className="hfr-bar">{i === na && <span key={`${na}-${runde}`} style={{ animationDuration: `${HOLD}ms` }} />}</span>
            <span className="hfr-nr">0{i + 1}</span>
            <span className="hfr-t">
              {b.tittel} <em>{b.mer}</em>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
