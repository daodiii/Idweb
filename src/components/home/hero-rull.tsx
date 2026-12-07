"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BILDER = [
  { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%" },
  { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%" },
  { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%" },
] as const;

export type RullMode = "rull" | "skyv" | "vindu";

/** How long each photograph stands before the next comes in (ms). */
export const HOLD = 5500;

/**
 * Self-running heroes (G «rull», H «skyv», I «vindu»): one photograph fills the hero; every few seconds the next one
 * comes in over it on its own, and the page scrolls normally the whole time. Nothing on screen marks the change. How a photograph comes in is CSS
 * (a-klar-hero.css): «rull» rises from below like a blind, «skyv» widens from a strip at the right edge, «vindu» grows
 * from a framed window. Classes: .on (coming in / standing), .forrige (the one it covers), .neste (waiting: the strip
 * or the window). With reduced motion it never changes by itself.
 */
export function HeroRull({ mode }: { mode: RullMode }) {
  const [na, setNa] = useState(0);
  const [forrige, setForrige] = useState<number | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setForrige(na);
      setNa((na + 1) % BILDER.length);
    }, HOLD);
    return () => clearTimeout(t);
  }, [na]);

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
    </>
  );
}
