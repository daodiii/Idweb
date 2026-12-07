"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BILDER = [
  { src: "/images/hero/natur/forste-lys-redigert.webp", position: "62% 70%" },
  { src: "/images/hero/natur/fjordlys-redigert.webp", position: "50% 55%" },
  { src: "/images/hero/natur/nordlys-redigert.webp", position: "50% 40%" },
] as const;

/** How long each photograph stands before the next comes in (ms). */
export const HOLD = 5500;

/**
 * The hero's photographs: one fills the hero, and every HOLD ms the next rises in over it from below like a blind
 * (a-klar-hero.css). Nothing on screen marks the change, and the page scrolls normally the whole time.
 * Classes: .on (coming in / standing), .forrige (the one it covers). With reduced motion it never changes by itself.
 */
export function HeroRull() {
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

  return (
    <>
      <div className="hfr-pics" aria-hidden="true">
        {BILDER.map((b, i) => {
          const rolle = i === na ? (forrige === null ? " on forste" : " on") : i === forrige ? " forrige" : "";
          return (
            <div key={b.src} className={`hfr-pic${rolle}`}>
              <div className="hfr-in">
                <Image src={b.src} alt="" fill sizes="100vw" priority={i === 0} quality={90} style={{ objectPosition: b.position }} />
              </div>
            </div>
          );
        })}
        <div className="hfr-scrim" />
      </div>
    </>
  );
}
