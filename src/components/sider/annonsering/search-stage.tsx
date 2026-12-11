"use client";

import { useEffect, useState } from "react";

/**
 * The search-bar stage: a real search field, prefilled with what a customer might type. Under it the sponsored result for the
 * search builds itself (the business is a placeholder, «Bedriften din»), and then the inquiry arrives. Type your own trade and
 * town, or tap one of the examples. Nothing is searched or sent; no real search engine is named or drawn.
 */

const EXAMPLES = ["elektriker bærum", "rørlegger drammen", "frisør grünerløkka", "tannlege tromsø"] as const;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function parse(q: string) {
  const words = q.trim().split(/\s+/).filter(Boolean);
  const trade = words[0] ?? "";
  const town = words.slice(1).join(" ");
  return { trade: cap(trade), town: town ? town.split(" ").map(cap).join(" ") : "" };
}

export function SearchStage() {
  const [q, setQ] = useState<string>(EXAMPLES[0]);
  const [beat, setBeat] = useState(0);

  // each new search plays the result in again, then the inquiry
  useEffect(() => {
    const a = window.setTimeout(() => setBeat(1), 350);
    const b = window.setTimeout(() => setBeat(2), 1500);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [q]);

  const search = (next: string) => {
    setBeat(0);
    setQ(next);
  };

  const { trade, town } = parse(q);
  const what = trade ? `${trade}${town ? ` i ${town}` : ""}` : "Det dere gjør, der dere er";

  return (
    <div className="as-stage">
      <label className="as-field" data-ui>
        <span className="as-sr">Skriv et fag og et sted</span>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21" />
        </svg>
        <input value={q} onChange={(e) => search(e.target.value.slice(0, 40))} spellCheck={false} autoComplete="off" />
      </label>
      <div className="as-try">
        <span>Prøv:</span>
        {EXAMPLES.map((x) => (
          <button key={x} type="button" className={x === q ? "on" : undefined} onClick={() => search(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="as-out">
        <div className={`as-ad${beat >= 1 ? " in" : ""}`} data-ui>
          <div className="as-ad-dm">
            <b>Sponset</b>
            <i>BD</i>
            bedriften-din.no
          </div>
          <b className="as-ad-tt">{what} – ledig denne uken</b>
          <p className="as-ad-sn">Fortell kort hva du trenger, så tar vi kontakt.</p>
          <div className="as-ad-sl">
            <span>Få tilbud</span>
            <span>Ring oss</span>
          </div>
        </div>
        <div className={`as-lead${beat >= 2 ? " in" : ""}`} data-ui>
          <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 4h12v8H2zM2 4.5l6 4.5 6-4.5" />
          </svg>
          <span>
            <b>Ny henvendelse</b>
            <small>Fra annonsen{trade ? ` for ${trade.toLowerCase()}` : ""}</small>
          </span>
        </div>
      </div>
      <p className="as-note">Eksempel. Bedriften er en plassholder, og ingenting blir søkt eller sendt.</p>
    </div>
  );
}
