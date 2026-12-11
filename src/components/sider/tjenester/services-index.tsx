"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/home/arrow";
import { BookButton } from "@/components/tjenester/service-parts";
import { NEEDS, SERVICES } from "@/components/tjenester/oversikt-content";
import type { ServicePageSlug } from "@/components/tjenester/pages";
import { IndexArt } from "@/components/sider/tjenester/index-art";

/**
 * The services as one toolbox. The eight names are set large in one list; the stage beside it shows the service the reader is on
 * (the row crossing the middle of the screen, or the one under the pointer or focus), as that service's own mini interface on its
 * own field. Ticking needs above the list lights the matching names and steps the rest back. On a phone each name carries its
 * own picture under it, so nothing is pinned.
 */

/** Each service's field: the homepage bento's colours, and navy for the website itself, which has no tile there. */
export const FIELD: Record<ServicePageSlug, { bg: string; ink: string }> = {
  nettside: { bg: "#132646", ink: "#FFFFFF" },
  timebestilling: { bg: "#FFC933", ink: "#132646" },
  nettbutikk: { bg: "#86C8F7", ink: "#132646" },
  "ai-chatbot": { bg: "#3DBE78", ink: "#132646" },
  seo: { bg: "#FFC933", ink: "#132646" },
  annonsering: { bg: "#7E1D3C", ink: "#FFFFFF" },
  vedlikehold: { bg: "#3DBE78", ink: "#132646" },
  kundeportal: { bg: "#86C8F7", ink: "#132646" },
};

export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<ServicePageSlug[]>([]);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const hovering = useRef(false);

  // the row that crosses the middle band of the screen is the one on stage
  useEffect(() => {
    const els = rows.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        if (hovering.current) return;
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggle = (s: ServicePageSlug) => setPicked((a) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]));
  const cur = SERVICES[active];

  return (
    <div className="tx-ix">
      <fieldset className="tx-need">
        <legend>Hva trenger dere?</legend>
        <div className="tx-need-row">
          {NEEDS.map((n) => {
            const on = picked.includes(n.slug);
            return (
              <label key={n.slug} className={on ? "on" : undefined} style={{ ["--f" as string]: FIELD[n.slug].bg } as CSSProperties}>
                <input type="checkbox" checked={on} onChange={() => toggle(n.slug)} />
                {n.q}
              </label>
            );
          })}
        </div>
        <p className="tx-need-sum" aria-live="polite">
          {picked.length === 0
            ? "Velg det som passer, så lyser tjenestene det gjelder opp i listen. Du kan velge flere."
            : `Du har valgt ${picked.length} ${picked.length === 1 ? "tjeneste" : "tjenester"}. Book en gratis prat, så får dere pris på akkurat ${picked.length === 1 ? "den" : "disse"}.`}
        </p>
        {picked.length > 0 && (
          <div className="tx-need-act">
            <BookButton />
          </div>
        )}
      </fieldset>

      <div className={`tx-ix-body${picked.length ? " picking" : ""}`}>
        <ol className="tx-list" onMouseLeave={() => (hovering.current = false)}>
          {SERVICES.map((s, i) => {
            const f = FIELD[s.slug];
            const state = picked.length ? (picked.includes(s.slug) ? " lit" : " dim") : "";
            return (
              <li
                key={s.slug}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                data-i={i}
                className={`tx-row${i === active ? " on" : ""}${state}`}
                style={{ ["--f" as string]: f.bg, ["--fi" as string]: f.ink } as CSSProperties}
                onMouseEnter={() => {
                  hovering.current = true;
                  setActive(i);
                }}
              >
                <Link href={s.href} className="tx-row-a" onFocus={() => setActive(i)}>
                  <span className="tx-row-name">
                    {s.name}
                    <span className="tx-row-go" aria-hidden="true">
                      <Arrow size={28} />
                    </span>
                  </span>
                  <span className="tx-row-line">{s.line}</span>
                </Link>
                {/* the phone shows each service's picture under its own name */}
                <div className="tx-row-art" aria-hidden="true" style={{ background: f.bg }}>
                  <IndexArt slug={s.slug} />
                </div>
              </li>
            );
          })}
        </ol>

        <div className="tx-stage-col" aria-hidden="true">
          <div className="tx-stage" style={{ background: FIELD[cur.slug].bg, color: FIELD[cur.slug].ink }}>
            {SERVICES.map((s, i) => (
              <div key={s.slug} className={`tx-slide${i === active ? " on" : ""}`}>
                <IndexArt slug={s.slug} />
              </div>
            ))}
            <p className="tx-stage-cap">
              <b>{cur.name}</b>
              <span>Bedriftene i eksemplene er oppdiktet.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
