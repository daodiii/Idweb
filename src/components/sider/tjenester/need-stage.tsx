"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Arrow } from "@/components/home/arrow";
import { BookButton } from "@/components/tjenester/service-parts";
import { NEEDS, SERVICES } from "@/components/tjenester/oversikt-content";
import type { ServicePageSlug } from "@/components/tjenester/pages";
import { FIELD } from "@/components/sider/tjenester/fields";

const START: ServicePageSlug[] = ["nettside", "seo"];

/**
 * The hero's live part: the needs in the customer's own words on the left, and on the right a white sheet that fills with the
 * services those needs call for, in the order they were picked. Two needs start ticked so the sheet is never empty on arrival.
 * Nothing is saved or sent; the button goes to the quote request further down.
 */
export function NeedStage() {
  const [picked, setPicked] = useState<ServicePageSlug[]>(START);
  const toggle = (s: ServicePageSlug) => setPicked((a) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]));
  const rows = picked.map((slug) => SERVICES.find((s) => s.slug === slug)!).filter(Boolean);

  return (
    <div className="ns">
      <fieldset className="ns-needs">
        <legend>Hva trenger bedriften?</legend>
        <div>
          {NEEDS.map((n) => {
            const on = picked.includes(n.slug);
            return (
              <label key={n.slug} className={on ? "on" : undefined} style={{ "--f": FIELD[n.slug].bg } as CSSProperties}>
                <input type="checkbox" checked={on} onChange={() => toggle(n.slug)} />
                <i aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    {on ? <path d="M3 7.4 5.8 10 11 4.4" /> : <path d="M7 3v8M3 7h8" />}
                  </svg>
                </i>
                {n.q}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="ns-sheet" data-ui>
        <div className="ns-sheet-head">
          <b>Dette lager vi for dere</b>
          <span>{rows.length === 0 ? "Ingenting valgt ennå" : `${rows.length} av 8`}</span>
        </div>
        {rows.length === 0 ? (
          <p className="ns-empty">Trykk på det som passer, så kommer tjenestene her.</p>
        ) : (
          <ol className="ns-rows">
            {rows.map((s) => (
              <li key={s.slug} style={{ "--f": FIELD[s.slug].bg, "--fi": FIELD[s.slug].ink } as CSSProperties}>
                <Link href={s.href}>
                  <i aria-hidden="true" />
                  <span>
                    <b>{s.name}</b>
                    <small>{s.line}</small>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
        )}
        <div className="ns-sheet-foot">
          <p>{rows.length === 0 ? "Usikker? Vi hjelper dere å velge." : "Book en gratis prat, så får dere pris på akkurat dette."}</p>
          <BookButton />
        </div>
      </div>
    </div>
  );
}
