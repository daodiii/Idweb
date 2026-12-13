"use client";

import { useEffect, useState } from "react";
import { DAYS, SLOTS } from "@/components/tjenester/timebestilling-content";

const FULL: Record<string, string> = { Man: "mandag", Tir: "tirsdag", Ons: "onsdag", Tor: "torsdag", Fre: "fredag" };

/**
 * The page's live thing: book a time on the example clinic's phone, and the e-mails the booking sends arrive beside it, one
 * after the other. The texts are the ones the real e-mails carry (timebestilling-content.ts); only the day and time follow the
 * visitor's pick. Nothing is sent. Without script the phone shows the picker with tirsdag 10:30 chosen.
 */
export function TryBooking() {
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState<string>("10:30");
  const [booked, setBooked] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!booked) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ids = (reduce ? [0, 0, 0] : [380, 1250, 2200]).map((ms, i) => window.setTimeout(() => setShown(i + 1), ms));
    return () => ids.forEach(clearTimeout);
  }, [booked]);

  const [dShort, dNum] = DAYS[day];
  const dayName = FULL[dShort];
  const dotTime = slot.replace(":", ".");

  function reset() {
    setBooked(false);
    setShown(0);
  }

  const mails = [
    { who: "Til kunden", when: "Med en gang", subject: "Timen din hos Bjølsen Fysioterapi er bekreftet", body: "Hei Ida, timen din er bekreftet. Kalenderinvitasjonen ligger vedlagt.", attach: "time.ics" },
    { who: "Til dere", when: "Innen fem minutter", subject: "Ny booking: Ida Larsen", body: "Navn, telefon og e-post, og en lenke til portalen." },
    { who: "Til kunden", when: "Når timen er mindre enn et døgn unna", subject: `Påminnelse: Første konsultasjon ${dayName} ${dotTime}`, body: "Hei Ida, dette er en påminnelse om timen din." },
  ];

  return (
    <div className="tbs-try">
      <div className="tbs-phone" data-ui="">
        <div className="tbs-phone-screen">
          <div className="tbs-ph-top">
            <i aria-hidden="true" />
            <b>Bjølsen Fysioterapi</b>
          </div>
          {!booked ? (
            <div className="tbs-pick">
              <p className="tbs-ph-h">Når vil du komme?</p>
              <p className="tbs-ph-sub">Første konsultasjon · 60 min</p>
              <div className="tbs-days" role="group" aria-label="Velg dag">
                {DAYS.map(([d, n], i) => (
                  <button key={d} type="button" aria-pressed={i === day} onClick={() => setDay(i)}>
                    <small>{d}</small>
                    {n}
                  </button>
                ))}
              </div>
              <div className="tbs-slots" role="group" aria-label="Velg klokkeslett">
                {SLOTS.map((t) => (
                  <button key={t} type="button" aria-pressed={t === slot} onClick={() => setSlot(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <button type="button" className="tbs-go" onClick={() => setBooked(true)}>
                Bestill {dayName} {slot}
              </button>
            </div>
          ) : (
            <div className="tbs-done" aria-live="polite">
              <span className="tbs-check" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              <p className="tbs-ph-h">Timen er bestilt</p>
              <p className="tbs-done-when">
                {dayName[0].toUpperCase() + dayName.slice(1)} {dNum}. kl. {dotTime}
              </p>
              <p className="tbs-ph-sub">Bekreftelsen er sendt på e-post.</p>
              <button type="button" className="tbs-again" onClick={reset}>
                Velg en annen tid
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="tbs-mails" aria-live="polite">
        <p className="tbs-mails-h">{booked ? "Det som sendes av seg selv" : "Trykk «Bestill», så kommer e-postene her"}</p>
        <ol>
          {mails.map((m, i) => (
            <li key={m.subject.slice(0, 12) + i} className={i < shown ? "tbs-mail in" : "tbs-mail"} data-ui="">
              <div className="tbs-mail-top">
                <span>{m.who}</span>
                <span>{m.when}</span>
              </div>
              <b>{m.subject}</b>
              <p>{m.body}</p>
              {m.attach && <span className="tbs-attach">{m.attach}</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
