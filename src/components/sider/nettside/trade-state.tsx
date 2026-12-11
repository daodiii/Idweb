"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MiniSite, TRADES, type Trade } from "@/components/sider/nettside/mini-site";

/**
 * The trade the visitor picked in the hero, shared down the page: the offer sheet, the search result and the code below all
 * follow it, so the choice carries through the whole page instead of ending at the hero.
 */
type Ctx = { cur: number; pick: (i: number) => void };
const TradeCtx = createContext<Ctx>({ cur: 0, pick: () => {} });

export function TradeProvider({ children }: { children: ReactNode }) {
  const [cur, pick] = useState(0);
  return <TradeCtx.Provider value={{ cur, pick }}>{children}</TradeCtx.Provider>;
}

export const useTrade = () => useContext(TradeCtx);

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

/** The offer sheet for the picked business: each page and what is on it, and the fixed price line. */
export function OfferPaper() {
  const t: Trade = TRADES[useTrade().cur];
  return (
    <div className="nx-paper" data-ui key={t.id}>
      <div className="nx-paper-top">
        <b>Tilbud til {t.name}</b>
        <span>Eksempel</span>
      </div>
      <ul>
        {t.offer.map(([a, b]) => (
          <li key={a}>
            <Check />
            <span>
              <b>{a}</b>
              {b}
            </span>
          </li>
        ))}
      </ul>
      <div className="nx-paper-price">
        <span>Pris</span>
        <b>Fast, avtalt før vi starter</b>
      </div>
    </div>
  );
}

/** What customers see: the picked site itself. */
export function LayerSite() {
  return <MiniSite trade={TRADES[useTrade().cur]} />;
}

/** What Google gets: the picked site's title, address and description as a search result. */
export function LayerSnippet() {
  const t = TRADES[useTrade().cur];
  return (
    <div className="nx-snip" data-ui>
      <span className="nx-snip-url">
        <i />
        {t.domain}
      </span>
      <b>
        {t.name} | {t.kind} i Oslo
      </b>
      <span className="nx-snip-desc">{t.lede}</span>
      <span className="nx-snip-row">
        <em>{t.info}</em>
        {t.nav.slice(0, 2).join(" · ")}
      </span>
    </div>
  );
}

/** The code we write: the structured data in the page head, with the picked business filled in. */
export function LayerCode() {
  const t = TRADES[useTrade().cur];
  return (
    <pre className="nx-code" aria-label="Eksempel på strukturerte data i koden">
      <code>
        <span className="c">{"// Strukturerte data i <head>"}</span>
        {"\n{\n  "}
        <span className="k">&quot;@type&quot;</span>: <span className="s">&quot;{t.schema}&quot;</span>
        {",\n  "}
        <span className="k">name</span>: <span className="s">&quot;{t.name}&quot;</span>
        {",\n  "}
        <span className="k">url</span>: <span className="s">&quot;https://{t.domain}&quot;</span>
        {",\n  "}
        <span className="k">address</span>: {"{ "}
        <span className="k">addressLocality</span>: <span className="s">&quot;Oslo&quot;</span>
        {" },\n  "}
        <span className="k">openingHours</span>: <span className="s">&quot;Mo-Fr 08:00-17:00&quot;</span>
        {"\n}"}
      </code>
    </pre>
  );
}
