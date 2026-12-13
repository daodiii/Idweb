"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * «Fra første melding til lansert side», the page's one live thing: the old BriefToSite loop, made into five steps the
 * visitor can press through. Each step adds one layer to the stage (message, answer, sketch, finished site, launch).
 * The server renders the finished state, so without script every layer is visible. In view, it plays once from the
 * first step; any press stops the autoplay. With reduced motion it never autoplays. Styles: sider/om-oss.css, .oo-st.
 */

const STEPS = [
  { key: "melding", label: "Meldingen", text: "Du skriver med egne ord. Det holder å vite at noe må bli bedre." },
  { key: "svar", label: "Svaret", text: "Du får svar fra den som skal bygge, med spørsmål i stedet for et skjema." },
  { key: "skisse", label: "Skissen", text: "Vi skisserer siden blokk for blokk, og du sier hva du synes underveis." },
  { key: "siden", label: "Nettsiden", text: "Skissen blir en side som ligner bedriften. Her: Kongsvinger Tannhelse." },
  { key: "lansert", label: "Lansert", text: "Siden går live, og vi er med videre etter lansering." },
] as const;

const LAST = STEPS.length - 1;

export function BriefStepper() {
  const [step, setStep] = useState<number>(LAST);
  const [auto, setAuto] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Start the autoplay once, the first time the stage is mostly in view.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStep(0);
          setAuto(true);
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || step >= LAST) return;
    const t = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 >= LAST) setAuto(false);
    }, 2200);
    return () => window.clearTimeout(t);
  }, [auto, step]);

  const go = (i: number) => {
    setAuto(false);
    setStep(Math.max(0, Math.min(i, LAST)));
  };

  return (
    <div className="oo-st" ref={root} data-step={STEPS[step].key}>
      <ol className="oo-st-steps" aria-label="Fem steg fra melding til lansert side">
        {STEPS.map((s, i) => (
          <li key={s.key}>
            <button
              type="button"
              className={i === step ? "on" : i < step ? "done" : undefined}
              aria-current={i === step ? "step" : undefined}
              aria-controls="oo-st-stage"
              onClick={() => go(i)}
            >
              <b>{s.label}</b>
              <span>{s.text}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="oo-st-stage" id="oo-st-stage" aria-live="polite" data-ui>
        <p className={`oo-st-msg oo-st-in${step >= 0 ? " show" : ""}`}>
          <span className="oo-st-who">Ny henvendelse</span>
          Vi trenger en ny nettside, men vet ikke helt hvor vi skal begynne.
        </p>
        <p className={`oo-st-msg oo-st-out${step >= 1 ? " show" : ""}`}>
          <span className="oo-st-who">Ilyas Solutions</span>
          Da tar vi en prat. Vi stiller spørsmålene.
        </p>
        <div className={`oo-st-win${step >= 2 ? " show" : ""}`} aria-hidden={step < 2}>
          <div className="oo-st-bar">
            <i />
            <i />
            <i />
            <span>kongsvingertannhelse.no</span>
          </div>
          <div className="oo-st-page">
            <span className="oo-sk oo-sk-nav" />
            <span className="oo-sk oo-sk-hero" />
            <span className="oo-sk oo-sk-a" />
            <span className="oo-sk oo-sk-b" />
            <span className="oo-sk oo-sk-c" />
            <Image
              className={`oo-st-shot${step >= 3 ? " show" : ""}`}
              src="/images/kunder/kongsvinger-tannhelse/hero-desktop.webp"
              alt="Forsiden til Kongsvinger Tannhelse, med byen tegnet slik den ser ut fra festningen"
              width={2400}
              height={1500}
              sizes="(max-width: 900px) 92vw, 640px"
            />
          </div>
          <span className={`oo-st-live${step >= 4 ? " show" : ""}`}>Lansert</span>
        </div>
      </div>

      <div className="oo-st-nav">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0}>
          Forrige
        </button>
        <button type="button" className="next" onClick={() => go(step >= LAST ? 0 : step + 1)}>
          {step >= LAST ? "Se det fra start" : "Neste steg"}
        </button>
      </div>
    </div>
  );
}
