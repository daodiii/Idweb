"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

const TIDER = [
  { id: "morgen", label: "Morgen", src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%" },
  { id: "dag", label: "Dag", src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%" },
  { id: "natt", label: "Natt", src: "/images/hero/natur/nordlys.jpg", position: "50% 40%" },
] as const;
type Tid = (typeof TIDER)[number]["id"];

const noop = () => () => {};

/** The part of the day it is in Norway right now: 04–10 morning, 10–18 day, otherwise night. */
function tidNa(): Tid {
  const h = Number(new Intl.DateTimeFormat("nb-NO", { timeZone: "Europe/Oslo", hour: "numeric", hourCycle: "h23" }).format(new Date()));
  return h >= 4 && h < 10 ? "morgen" : h >= 10 && h < 18 ? "dag" : "natt";
}

/**
 * «dognet» hero: three photographs stacked; the one for the time of day in Norway shows, and a row of three buttons lets
 * the visitor switch (the crossfade is CSS, a-klar-hero.css). The server renders «morgen»; after mounting the client
 * moves to the real time, so markup never mismatches. `initial` (?tid=) fixes the start for previews.
 */
export function HeroDognet({ initial }: { initial?: string }) {
  const fixed = TIDER.some((t) => t.id === initial) ? (initial as Tid) : null;
  // the server has no clock of the visitor's day: null there, the real part of the day in the browser
  const na = useSyncExternalStore(noop, tidNa, () => null);
  const [chosen, setValgt] = useState<Tid | null>(null);
  const valgt: Tid = chosen ?? fixed ?? na ?? "morgen";

  return (
    <>
      <div className="hfd-pics" aria-hidden="true">
        {TIDER.map((t, i) => (
          <div key={t.id} className={`hf-pic hfd-pic${t.id === valgt ? " on" : ""}`}>
            <Image src={t.src} alt="" fill sizes="100vw" priority={i === 0} quality={82} style={{ objectPosition: t.position }} />
          </div>
        ))}
      </div>
      <div className="hfd-tider wrap" role="group" aria-label="Himmelen over Norge">
        {TIDER.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === valgt} onClick={() => setValgt(t.id)}>
            {t.label}
            {t.id === na && <span className="hfd-na">nå</span>}
          </button>
        ))}
      </div>
    </>
  );
}
