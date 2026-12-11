"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One painted fjord in three lights (scripts/illustrations/fjord/build.py). Same geometry and the same brushwork in
 * each, so only the light changes. Day comes first: it is what loads first and what reduced-motion visitors keep.
 */
const LYS = ["dag", "natt", "morgen"] as const;
const BASE = "/images/hero/tegnet/fjord-";
const BREDDER = [1280, 1920, 2560] as const;
const sett = (lys: string, ext: string) => BREDDER.map((w) => `${BASE}${lys}-${w}.${ext} ${w}w`).join(", ");
/** The picture always covers the hero. On an upright screen that makes it wider than the screen: 1.6 x the hero's height. */
const SIZES = "max(100vw, 128vh)";

/** How long each light stands before the next dissolves in (ms); the dissolve itself is in a-klar-hero-tegnet.css. */
export const HOLD = 5200;

/**
 * The hero's picture: the same fjord by day, under the northern lights and at dawn. Every HOLD ms the next light
 * dissolves in over the one before, so it reads as time passing over one place. Nothing on screen marks the change.
 * With reduced motion it stays at day. Phones get an upright crop of the same painting (the -mobil files).
 * Classes: .on (dissolving in, on top), .forrige (the light it covers); the rest wait at opacity 0.
 */
export function HeroTegnet() {
  const [na, setNa] = useState(0);
  const [forrige, setForrige] = useState<number | null>(null);
  const bilder = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let avbrutt = false;
    const t = setTimeout(() => {
      const neste = (na + 1) % LYS.length;
      const bytt = () => {
        if (avbrutt) return;
        setForrige(na);
        setNa(neste);
      };
      // a light that is not decoded yet would pop in halfway through its own dissolve
      const img = bilder.current[neste];
      if (img?.decode) img.decode().then(bytt, bytt);
      else bytt();
    }, HOLD);
    return () => {
      avbrutt = true;
      clearTimeout(t);
    };
  }, [na]);

  return (
    <div className="hfr-pics htg" aria-hidden="true">
      {LYS.map((lys, i) => (
        <picture key={lys}>
          <source media="(max-width: 719px)" type="image/avif" srcSet={`${BASE}${lys}-mobil.avif`} />
          <source media="(max-width: 719px)" type="image/webp" srcSet={`${BASE}${lys}-mobil.webp`} />
          <source type="image/avif" srcSet={sett(lys, "avif")} sizes={SIZES} />
          {/* eslint-disable-next-line @next/next/no-img-element -- art-directed sources in fixed sizes, made by our own script */}
          <img
            ref={(el) => {
              bilder.current[i] = el;
            }}
            className={`htg-lys${i === na ? " on" : i === forrige ? " forrige" : ""}`}
            src={`${BASE}${lys}-1920.webp`}
            srcSet={sett(lys, "webp")}
            sizes={SIZES}
            alt=""
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
          />
        </picture>
      ))}
      <div className="hfr-scrim" />
    </div>
  );
}
