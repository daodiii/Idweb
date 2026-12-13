"use client";

import { useEffect, useState } from "react";
import { osloSky, answerBy, pad, type OsloNow } from "@/lib/sider/oslo-sky";

/** The current Oslo time, refreshed every 20 s; null on the server and in the first client render. */
function useOslo(): OsloNow | null {
  const [now, setNow] = useState<OsloNow | null>(null);
  useEffect(() => {
    const tick = () => setNow(osloSky(new Date()));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return now;
}

/**
 * «Hva skjer videre», on the clock: the four steps as they stand, with the first two stamped with real Oslo times once
 * the page knows them («Sendt nå, 05:42» and «senest i morgen kl. 05:42», from the promise to answer within 24 hours).
 */
export function NextSteps({ steps }: { steps: readonly string[] }) {
  const now = useOslo();
  const when = [
    now ? `Nå, kl. ${pad(now.hh)}:${pad(now.mm)}` : "Nå",
    now ? `Senest ${answerBy(now)}` : "Innen 24 timer",
    "Etter samtalen",
    "Når du er klar",
  ];
  return (
    <ol className="kt-steps">
      {steps.map((s, i) => (
        <li key={s}>
          <span className="kt-when">{when[i]}</span>
          <p>{s}</p>
        </li>
      ))}
    </ol>
  );
}

const DAYS = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"];

/**
 * The opening hours as a week: each day a bar from 00 to 24 with the open hours (08–17, Monday to Friday) filled in,
 * and a marker where Oslo is right now. Without script the week shows without the marker.
 */
export function WeekHours() {
  const now = useOslo();
  const today = now ? (now.weekday + 6) % 7 : -1; // Monday first
  const at = now ? ((now.hh + now.mm / 60) / 24) * 100 : 0;
  return (
    <div className="kt-week" data-ui>
      {DAYS.map((d, i) => (
        <div key={d} className={`kt-day${i < 5 ? " work" : ""}${i === today ? " today" : ""}`}>
          <span className="kt-day-n">{d}</span>
          <span className="kt-day-bar">
            {i < 5 && <span className="kt-open" />}
            {i === today && <span className="kt-mark" role="img" style={{ left: `${at}%` }} aria-label={`Nå, kl. ${pad(now!.hh)}:${pad(now!.mm)}`} />}
          </span>
        </div>
      ))}
      <div className="kt-week-scale" aria-hidden="true">
        <span>00</span>
        <span>08</span>
        <span>17</span>
        <span>24</span>
      </div>
    </div>
  );
}
