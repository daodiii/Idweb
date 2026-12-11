"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * The road from product to parcel, pinned. As the reader scrolls, one shop screen walks through the four stops (the product page,
 * the basket, payment, the receipt) while the words on the left change with it. Pick a product on the first screen and that pick is
 * what lands in the basket, gets paid for and prints on the receipt. Kvist is a made-up bicycle shop, labelled as an example.
 * On a phone, and with reduced motion, nothing is pinned: the four stops stand one under the other.
 */

const PRODUCTS = [
  { id: "las", name: "Kvist Pro U-lås", price: 449, left: "3 igjen", tint: "#86C8F7" },
  { id: "lykt", name: "Kvist Lys 400", price: 299, left: "8 igjen", tint: "#FFC933" },
  { id: "bjelle", name: "Kvist Bjelle", price: 129, left: "Bare 1 igjen", tint: "#3DBE78" },
] as const;

const SHIP = 79;

const STOPS = [
  { t: "Kunden finner varen.", p: "Hver vare har sin egen side, med bilde, pris og hvor mange som er igjen. Velg en vare her, så følger den med hele veien." },
  { t: "Handlekurven.", p: "Få steg fra handlekurv til betalt. Kunden velger frakt, og fraktprisen vises før betaling." },
  { t: "Kunden betaler.", p: "Vi setter opp betalingen før butikken åpner, og tester et helt kjøp fra handlekurv til bekreftelse på e-post." },
  { t: "Kvitteringen kommer.", p: "Kunden får bekreftelse på e-post, og ordren ligger hos dere. Når dere har sendt den, får kunden en e-post til." },
] as const;

function Glyph({ id }: { id: (typeof PRODUCTS)[number]["id"] }) {
  if (id === "las")
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path d="M38 64V42a22 22 0 0 1 44 0v22" fill="none" stroke="#132646" strokeWidth="11" strokeLinecap="round" />
        <rect x="26" y="58" width="68" height="44" rx="10" fill="#132646" />
        <circle cx="60" cy="78" r="6" fill="#86C8F7" />
        <rect x="57" y="80" width="6" height="12" rx="3" fill="#86C8F7" />
      </svg>
    );
  if (id === "lykt")
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path d="M70 46 112 30v60L70 74z" fill="#FFF3C4" />
        <rect x="18" y="40" width="56" height="40" rx="12" fill="#132646" />
        <circle cx="62" cy="60" r="10" fill="#FFF3C4" />
        <rect x="30" y="80" width="10" height="16" rx="3" fill="#132646" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 78c4-6 6-14 6-26a24 24 0 0 1 48 0c0 12 2 20 6 26z" fill="#132646" />
      <rect x="24" y="76" width="72" height="10" rx="5" fill="#132646" />
      <circle cx="60" cy="94" r="7" fill="#132646" />
      <path d="M50 46a12 12 0 0 1 12-10" fill="none" stroke="#3DBE78" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const kr = (n: number) => `${n.toLocaleString("nb-NO")} kr`;

function Screen({ step, pick, onPick }: { step: number; pick: number; onPick?: (i: number) => void }) {
  const p = PRODUCTS[pick];
  const total = p.price + SHIP;
  if (step === 0)
    return (
      <div className="sj-scr sj-prod">
        <div className="sj-top">
          <b>Kvist</b>
          <span>Handlekurv</span>
        </div>
        <div className="sj-pic" style={{ background: p.tint }}>
          <Glyph id={p.id} />
        </div>
        <span className="sj-left">{p.left}</span>
        <b className="sj-name">{p.name}</b>
        <span className="sj-price">{kr(p.price)}</span>
        <div className="sj-choose" role="radiogroup" aria-label="Velg en vare">
          {PRODUCTS.map((x, i) => (
            <button key={x.id} type="button" role="radio" aria-checked={i === pick} className={i === pick ? "on" : undefined} style={{ ["--t" as string]: x.tint } as CSSProperties} onClick={() => onPick?.(i)} tabIndex={onPick ? 0 : -1}>
              <Glyph id={x.id} />
              <span className="sj-sr">{x.name}</span>
            </button>
          ))}
        </div>
        <span className="sj-btn">Legg i handlekurv</span>
      </div>
    );
  if (step === 1)
    return (
      <div className="sj-scr">
        <div className="sj-top">
          <b>Handlekurv</b>
          <span>Steg 1 av 2</span>
        </div>
        <div className="sj-line">
          <span className="sj-thumb" style={{ background: p.tint }}>
            <Glyph id={p.id} />
          </span>
          <span>
            <b>{p.name}</b>
            <small>1 stk</small>
          </span>
          <b>{kr(p.price)}</b>
        </div>
        <div className="sj-ship">
          <small>Frakt</small>
          {[
            ["Sending i posten", kr(SHIP)],
            ["Hent hos oss", "0 kr"],
            ["Fri frakt over 800 kr", ""],
          ].map(([a, b], i) => (
            <span key={a} className={i === 0 ? "on" : undefined}>
              <i />
              {a}
              <em>{b}</em>
            </span>
          ))}
        </div>
        <div className="sj-sum">
          <span>Til sammen</span>
          <b>{kr(total)}</b>
        </div>
        <span className="sj-btn">Til betaling</span>
      </div>
    );
  if (step === 2)
    return (
      <div className="sj-scr">
        <div className="sj-top">
          <b>Betaling</b>
          <span>Steg 2 av 2</span>
        </div>
        <div className="sj-pay">
          <span className="on">
            <i />
            Betaling
          </span>
          <span>
            <i />
            Kort
          </span>
        </div>
        <div className="sj-sum">
          <span>Å betale</span>
          <b>{kr(total)}</b>
        </div>
        <span className="sj-btn sj-paid">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
          Betalt
        </span>
        <small className="sj-note">Fraktprisen ble vist før betaling.</small>
      </div>
    );
  return (
    <div className="sj-receipt">
      <div className="sj-rc-head">
        <b>Kvist</b>
        <span>Kvittering</span>
      </div>
      <div className="sj-rc-row">
        <span>Ordre</span>
        <b>#1043</b>
      </div>
      <div className="sj-rc-row">
        <span>{p.name}</span>
        <b>{kr(p.price)}</b>
      </div>
      <div className="sj-rc-row">
        <span>Sending i posten</span>
        <b>{kr(SHIP)}</b>
      </div>
      <div className="sj-rc-row sj-rc-total">
        <span>Betalt</span>
        <b>{kr(total)}</b>
      </div>
      <p className="sj-rc-foot">Bekreftelse sendt til kari@eksempel.no</p>
    </div>
  );
}

export function ShopJourney() {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const run = r.height - window.innerHeight;
        if (run <= 0) return;
        const prog = Math.min(1, Math.max(0, -r.top / run));
        setStep(Math.min(STOPS.length - 1, Math.floor(prog * STOPS.length)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="sj" ref={root} data-step={step}>
      {/* the pinned run (wide screens) */}
      <div className="sj-pin">
        <div className="wrap sj-grid">
          <div className="sj-words">
            <ol className="sj-road" aria-label="Veien fra vare til pakke">
              {["Varen", "Handlekurven", "Betaling", "Kvitteringen"].map((s, i) => (
                <li key={s} className={i === step ? "on" : i < step ? "done" : undefined}>
                  {s}
                </li>
              ))}
            </ol>
            <div className="sj-say">
              {STOPS.map((s, i) => (
                <div key={s.t} className={`sj-say-i${i === step ? " on" : ""}`} aria-hidden={i !== step}>
                  <h3>{s.t}</h3>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="sj-stage" data-ui aria-label="Eksempel: Kvist, en oppdiktet sykkelbutikk">
            <span className="sj-tag">Eksempel</span>
            {STOPS.map((s, i) => (
              <div key={s.t} className={`sj-slot${i === step ? " on" : ""}${i < step ? " past" : ""}`} aria-hidden={i !== step}>
                <Screen step={i} pick={pick} onPick={i === 0 ? setPick : undefined} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* the same road, stacked (phones and reduced motion) */}
      <ol className="wrap sj-stack">
        {STOPS.map((s, i) => (
          <li key={s.t} className={`sj-stack-i sj-stack-${i}`}>
            <h3>{s.t}</h3>
            <p>{s.p}</p>
            <div className="sj-stack-field" data-ui>
              <Screen step={i} pick={pick} onPick={i === 0 ? setPick : undefined} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
