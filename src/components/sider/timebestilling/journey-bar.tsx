"use client";

import { useState, type CSSProperties } from "react";
import { MAILS } from "@/components/tjenester/timebestilling-content";

type Stage = { id: string; when: string; title: string; grow: number; tone: string; mail?: number; text?: string };

/**
 * From booking to the appointment as one bar: each stage's width follows how long it really lasts, so the reader sees that the
 * e-mails are slivers and the wait is long and needs nobody. Choose a stage to read what is sent then. Texts from
 * timebestilling-content.ts. Starts on the first stage, so it reads without a click.
 */
const STAGES: readonly Stage[] = [
  { id: "bekreftelse", when: "Med en gang", title: "Bekreftelse til kunden", grow: 1, tone: "navy", mail: 0 },
  { id: "ny", when: "Innen fem minutter", title: "Beskjed til dere", grow: 1, tone: "blue", mail: 1 },
  { id: "vent", when: "Dagene før timen", title: "Ingen trenger å gjøre noe", grow: 4.2, tone: "grey", text: "Timen ligger i kalenderen til kunden og i portalen deres. Vil dere avbestille, trykker dere «Avbestill», og kunden får en e-post med en gang." },
  { id: "paminnelse", when: "Siste døgnet", title: "Påminnelse til kunden", grow: 2, tone: "yellow", mail: 2 },
  { id: "time", when: "Timen", title: "Kunden kommer", grow: 1.1, tone: "green", text: "Kunden har timen i kalenderen sin, og dere har den i portalen. Ingen har måttet ringe noen." },
];

export function JourneyBar() {
  const [cur, setCur] = useState(0);
  const s = STAGES[cur];
  const mail = s.mail !== undefined ? MAILS[s.mail] : undefined;
  const cancel = MAILS[3];
  return (
    <div className="tbs-jb">
      <div className="tbs-bar" role="group" aria-label="Fra bestilling til time" data-ui="">
        {STAGES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className={`tbs-seg t-${x.tone}`}
            style={{ "--g": x.grow } as CSSProperties}
            aria-pressed={i === cur}
            onClick={() => setCur(i)}
          >
            <span className="tbs-seg-when">{x.when}</span>
            <span className="tbs-seg-t">{x.title}</span>
          </button>
        ))}
      </div>
      <div className="tbs-jb-detail" key={s.id} aria-live="polite">
        {mail ? (
          <>
            <div className="tbs-letter" data-ui="">
              <div className="tbs-mail-top">
                <span>{mail.who === "kunden" ? "Til kunden" : "Til dere"}</span>
                <span>{mail.when}</span>
              </div>
              <b>{mail.subject}</b>
              {mail.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              {mail.attach && <span className="tbs-attach">{mail.attach}</span>}
            </div>
            <p className="tbs-why">{mail.why}</p>
          </>
        ) : (
          <>
            <p className="tbs-why tbs-why-big">{s.text}</p>
            {s.id === "vent" && (
              <div className="tbs-letter" data-ui="">
                <div className="tbs-mail-top">
                  <span>Til kunden</span>
                  <span>{cancel.when}</span>
                </div>
                <b>{cancel.subject}</b>
                {cancel.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
