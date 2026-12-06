"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const BILDER = [
  { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%", tittel: "Nettside", mer: "og nettbutikk" },
  { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%", tittel: "Booking", mer: "og kundeportal" },
  { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%", tittel: "AI", mer: "og synlighet" },
] as const;

export type RullMode = "rull" | "skyv" | "vindu";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll heroes (G «rull», H «skyv», I «vindu»): the first screen is one photograph; scrolling through the tall section
 * brings in the second and then the third over it, while the stage stays pinned. JS only writes progress: --t1 (photo 2
 * coming in) and --t2 (photo 3) on the section, plus which one is current for the label. How a photo comes in is CSS
 * (a-klar-hero.css): «rull» wipes up from below like a curtain, «skyv» widens from a strip at the right edge, «vindu»
 * grows from a framed window. With reduced motion nothing moves and the first photograph stays.
 */
export function HeroRull({ mode }: { mode: RullMode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [na, setNa] = useState(0);

  useEffect(() => {
    const sec = ref.current?.closest<HTMLElement>(".hf-rull");
    if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      const t1 = clamp((p - 0.06) / 0.4);
      const t2 = clamp((p - 0.54) / 0.4);
      sec.style.setProperty("--t1", t1.toFixed(4));
      sec.style.setProperty("--t2", t2.toFixed(4));
      sec.style.setProperty("--p", p.toFixed(4));
      sec.classList.toggle("t1-ferdig", t1 >= 1);
      setNa(t2 > 0.5 ? 2 : t1 > 0.5 ? 1 : 0);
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
  }, [mode]);

  return (
    <div ref={ref} className={`hfr-pics hfr-${mode}`} aria-hidden="true">
      {BILDER.map((b, i) => (
        <div key={b.src} className={`hfr-pic hfr-pic-${i + 1}`}>
          <div className="hfr-in">
            <Image src={b.src} alt="" fill sizes="100vw" priority={i === 0} quality={82} style={{ objectPosition: b.position }} />
          </div>
        </div>
      ))}
      <div className="hfr-scrim" />
      <div className="hfr-label wrap">
        <span className="hfr-nr">
          0{na + 1} <span>/ 03</span>
        </span>
        <span className="hfr-t" key={na}>
          {BILDER[na].tittel} <em>{BILDER[na].mer}</em>
        </span>
        <span className="hfr-bar">
          <span />
        </span>
      </div>
    </div>
  );
}
