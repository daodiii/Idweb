"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { EntryRow, ModuleScreen, PortalFrame } from "@/components/tjenester/portal-parts";
import { ENTRIES, MODULES } from "@/components/tjenester/kundeportal-content";

type Scene = { id: string; title: string; text: string; view: ReactNode };

function Login() {
  return (
    <div className="kps-login" data-ui="">
      <b className="kps-login-brand">Kundeportal</b>
      <p className="kps-login-h">Logg inn</p>
      <span className="kps-field">
        <small>E-post</small>
        post@bedriften-din.no
      </span>
      <span className="kps-field">
        <small>Passord</small>
        ••••••••••
      </span>
      <span className="kps-login-btn">Logg inn</span>
    </div>
  );
}

function Inbox() {
  return (
    <div className="pt-inbox">
      <p className="pt-lede">Når noen tar kontakt, havner de her.</p>
      {ENTRIES.map((e) => (
        <EntryRow key={e.id} e={e} />
      ))}
    </div>
  );
}

const ALL = MODULES.map((m) => m.id);

const SCENES: readonly Scene[] = [
  { id: "login", title: "Én innlogging", text: "Dere logger inn med e-post og passord. Én innlogging for alle modulene dere har.", view: <Login /> },
  {
    id: "innboks",
    title: "Innboksen",
    text: "Kunder som skriver i chatten eller bestiller time på nettsiden deres, havner i samme innboks. Der ringer dere tilbake og merker jobben som ferdig.",
    view: (
      <PortalFrame have={ALL} active="innboks">
        <Inbox />
      </PortalFrame>
    ),
  },
  ...MODULES.map((m) => ({
    id: m.id,
    title: m.label,
    text: m.lede,
    view: (
      <PortalFrame have={ALL} active={m.id}>
        <ModuleScreen id={m.id} />
      </PortalFrame>
    ),
  })),
];

/**
 * The page's signature: the scroll zooms from the login screen into the portal, then into each module, one screen at a time.
 * The stage is sticky and each scroll step brings the next screen forward out of the last one. Without script, on phones and
 * under reduced motion, the same screens simply stand one under the other with their captions. The numbers are the examples
 * from kundeportal-content.ts and are labelled as such.
 */
export function PortalZoom() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      setStep(Math.min(SCENES.length - 1, Math.floor(p * SCENES.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const apply = () => {
      setLive(mq.matches);
      if (mq.matches) measure();
    };
    const first = window.setTimeout(apply, 0);
    mq.addEventListener("change", apply);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(first);
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={live ? "kps-zoom is-live" : "kps-zoom"} style={live ? { height: `${SCENES.length * 85 + 30}vh` } : undefined}>
      <div className="kps-stage">
        <ol className="kps-track" aria-label="Fra innlogging til modulene">
          {SCENES.map((s, i) => (
            <li key={s.id} className={i === step ? "on" : i < step ? "past" : undefined} aria-current={live && i === step ? "step" : undefined}>
              {s.title}
            </li>
          ))}
        </ol>
        <div className="kps-scenes">
          {SCENES.map((s, i) => (
            <figure key={s.id} className={`kps-scene kps-s-${s.id} ${!live ? "" : i === step ? "is-on" : i < step ? "is-past" : "is-next"}`} aria-hidden={live && i !== step ? true : undefined}>
              <figcaption>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </figcaption>
              <div className="kps-view">{s.view}</div>
            </figure>
          ))}
        </div>
      </div>
      <p className="kps-note">Bedriften og tallene er eksempler.</p>
    </div>
  );
}
