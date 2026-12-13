"use client";

import { useEffect, useRef, useState } from "react";
import { FACTS, GREETING, QAS, type QA } from "@/components/tjenester/chatbot-content";

type Line = { from: "bot" | "me"; text: string; id: number };

/**
 * The page's live thing: tap a question and the assistant answers from the facts it has been given, which light up beside the
 * chat as it uses them. The questions and answers are the ones written for the earlier page (chatbot-content.ts); the last
 * question shows what it does when it does not know. Nothing is sent anywhere. Without script the window shows the greeting
 * and the first question answered.
 */
export function LiveChat() {
  const first = QAS[0];
  const [lines, setLines] = useState<Line[]>([
    { from: "bot", text: GREETING, id: 0 },
    { from: "me", text: first.q, id: 1 },
    { from: "bot", text: first.a, id: 2 },
  ]);
  const [asked, setAsked] = useState<string[]>([first.id]);
  const [used, setUsed] = useState<readonly string[]>(first.facts);
  const [typing, setTyping] = useState(false);
  const [partial, setPartial] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [lines, typing, partial]);

  function ask(qa: QA) {
    if (typing || partial !== null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAsked((a) => [...a, qa.id]);
    setLines((l) => [...l, { from: "me", text: qa.q, id: nextId.current++ }]);
    setUsed([]);
    const done = () => {
      setPartial(null);
      setLines((l) => [...l, { from: "bot", text: qa.a, id: nextId.current++ }]);
    };
    if (reduce) {
      setUsed(qa.facts);
      done();
      return;
    }
    setTyping(true);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setUsed(qa.facts);
        const words = qa.a.split(" ");
        words.forEach((_, i) => {
          timers.current.push(window.setTimeout(() => setPartial(words.slice(0, i + 1).join(" ")), i * 55));
        });
        timers.current.push(window.setTimeout(done, words.length * 55 + 120));
      }, 850),
    );
  }

  const left = QAS.filter((q) => !asked.includes(q.id));

  return (
    <div className="chs-live">
      <div className="chs-win" data-ui="">
        <div className="chs-head">
          <span className="chs-ava" aria-hidden="true">AI</span>
          <span>
            <b>Bedriften deres</b>
            <small>AI-assistent</small>
          </span>
        </div>
        <div className="chs-msgs" ref={box} role="log" aria-live="polite" aria-label="Samtale med assistenten">
          {lines.map((m) => (
            <p key={m.id} className={`chs-msg ${m.from}`}>
              {m.text}
            </p>
          ))}
          {typing && (
            <p className="chs-msg bot chs-dots" aria-label="Assistenten skriver">
              <i />
              <i />
              <i />
            </p>
          )}
          {partial !== null && <p className="chs-msg bot">{partial}</p>}
        </div>
        <div className="chs-ask" role="group" aria-label="Velg et spørsmål">
          {left.length ? (
            left.map((q) => (
              <button key={q.id} type="button" onClick={() => ask(q)} disabled={typing || partial !== null}>
                {q.q}
              </button>
            ))
          ) : (
            <span className="chs-ask-done">Det var alle spørsmålene i eksemplet.</span>
          )}
        </div>
      </div>
      <div className="chs-facts">
        <p className="chs-facts-h">Det den vet om bedriften</p>
        <ul>
          {FACTS.map((f) => (
            <li key={f.id} className={used.includes(f.id) ? "on" : undefined}>
              <span>{f.k}</span>
              <b>{f.v}</b>
            </li>
          ))}
        </ul>
        <p className="chs-facts-note">
          {used.length === 0 && asked.length > 1 && !typing && partial === null
            ? "Ingen fakta passet. Da sier den fra og ber om nummeret i stedet for å gjette."
            : "Faktaene den bruker i svaret, lyser opp. Svarene i eksemplet er skrevet på forhånd."}
        </p>
      </div>
    </div>
  );
}
