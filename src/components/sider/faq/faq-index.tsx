"use client";

import { useMemo, useState, useId } from "react";
import Link from "next/link";
import type { FAQ } from "@/types";

/** Words a visitor is likely to look for; each one is a shortcut that fills the search field. All match at least one answer. */
const SHORTCUTS = ["pris", "tid", "drift", "SEO", "hosting", "betaling"];

function fold(s: string) {
  return s.toLocaleLowerCase("nb-NO");
}

/** Wraps every hit of `q` in a <mark>, leaving the text itself exactly as written. */
function highlight(text: string, q: string) {
  if (!q) return text;
  const hay = fold(text);
  const needle = fold(q);
  const out: React.ReactNode[] = [];
  let from = 0;
  let at = hay.indexOf(needle, from);
  while (at !== -1) {
    if (at > from) out.push(text.slice(from, at));
    out.push(<mark key={at}>{text.slice(at, at + needle.length)}</mark>);
    from = at + needle.length;
    at = hay.indexOf(needle, from);
  }
  if (from < text.length) out.push(text.slice(from));
  return out;
}

/**
 * The FAQ as a question index: a yellow band with one giant figure (how many answers match) over a search field, then
 * every question as a filled tile. All fifteen are rendered on the server; filtering only sets `hidden`, so search
 * engines and visitors without JavaScript get the full list.
 */
export function FaqIndex({ faqs }: { faqs: readonly FAQ[] }) {
  const [q, setQ] = useState("");
  const inputId = useId();
  const term = q.trim();

  const hits = useMemo(
    () => faqs.map((f) => !term || fold(f.question + " " + f.answer).includes(fold(term))),
    [faqs, term],
  );
  const count = hits.filter(Boolean).length;

  return (
    <>
      <section className="fq-band" aria-labelledby="fq-sok-h">
        <div className="wrap fq-band-g">
          <div className="fq-count" aria-live="polite">
            <span className="fq-num" key={count}>
              {count}
            </span>
            <p className="fq-count-t" id="fq-sok-h">
              {!term && <>spørsmål folk faktisk stiller før de bestiller en nettside.</>}
              {term && count > 0 && (
                <>svar som nevner «{term}».</>
              )}
              {term && count === 0 && <>svar på «{term}» ennå. Spør oss direkte, så svarer vi innen 24 timer.</>}
            </p>
          </div>

          <div className="fq-search">
            <label htmlFor={inputId}>Søk i svarene</label>
            <div className="fq-field">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="9.5" cy="9.5" r="6.5" />
                <path d="m14.5 14.5 5 5" />
              </svg>
              <input
                id={inputId}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Skriv et ord, for eksempel pris"
                autoComplete="off"
                spellCheck={false}
              />
              {q && (
                <button type="button" className="fq-clear" onClick={() => setQ("")} aria-label="Tøm søket">
                  <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m2 2 10 10M12 2 2 12" />
                  </svg>
                </button>
              )}
            </div>
            <div className="fq-short" role="group" aria-label="Vanlige søkeord">
              {SHORTCUTS.map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={fold(term) === fold(w)}
                  onClick={() => setQ(fold(term) === fold(w) ? "" : w)}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fq-list" aria-labelledby="fq-svar-h">
        <div className="wrap fq-list-g">
          <div className="fq-side">
            <h2 id="fq-svar-h">Svarene, rett frem.</h2>
            <p>Trykk på et spørsmål for å åpne det. Mangler noe, send oss en melding.</p>
          </div>
          <div className="fq-tiles">
            {faqs.map((f, i) => (
              <details key={f.question} className="fq-tile" hidden={!hits[i]} open={i === 0}>
                <summary>
                  <span>{highlight(f.question, term)}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{highlight(f.answer, term)}</p>
              </details>
            ))}
            {count === 0 && (
              <p className="fq-none">
                Ingen treff. <Link href="/kontakt">Still spørsmålet ditt her</Link>, eller{" "}
                <button type="button" onClick={() => setQ("")}>
                  vis alle spørsmålene
                </button>
                .
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
