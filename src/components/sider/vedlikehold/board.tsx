"use client";

import { useEffect, useState } from "react";
import { NIGHT_LINES } from "@/components/tjenester/vedlikehold-content";

const OSLO = new Intl.DateTimeFormat("nb-NO", {
  timeZone: "Europe/Oslo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** Oslo wall-clock time now, as [h, m, s]. */
function osloNow(): [number, number, number] {
  const parts = OSLO.formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return [get("hour"), get("minute"), get("second")];
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Seconds from an Oslo time to the next 03.00 (the nightly backup in NIGHT_LINES). */
function toBackup([h, m, s]: [number, number, number]) {
  const now = h * 3600 + m * 60 + s;
  return (3 * 3600 - now + 86400) % 86400 || 86400;
}

const DAYS = 30;
/** The one night in the example where the checks found an error (the «fix» night in NIGHT_LINES). */
const FIX_NIGHT = 22;
const FIX = NIGHT_LINES.fix;

/**
 * The status board: one example site, watched all the time. The clock and the countdown come from the real time in Oslo and are
 * filled in after mount, so the server and the first paint show a fixed-width placeholder. Everything else is a labelled example.
 */
export function StatusBoard() {
  const [now, setNow] = useState<[number, number, number] | null>(null);

  useEffect(() => {
    const tick = () => setNow(osloNow());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const clock = now ? [pad(now[0]), pad(now[1]), pad(now[2])] : ["--", "--", "--"];
  const left = now ? toBackup(now) : null;
  const countdown = left === null ? "om -- t -- min" : `om ${Math.floor(left / 3600)} t ${Math.floor((left % 3600) / 60)} min`;

  return (
    <div className="vhs-board" data-ui="">
      <div className="vhs-board-top">
        <span className="vhs-tag">Eksempel</span>
        <b>bedriften-din.no</b>
        <span className="vhs-live">
          <i aria-hidden="true" />I drift
        </span>
      </div>

      <div className="vhs-next">
        <small>Neste sikkerhetskopi, kl. 03.00</small>
        <b suppressHydrationWarning>{countdown}</b>
        <span className="vhs-now">
          Klokka i Oslo nå:{" "}
          <time aria-live="off" suppressHydrationWarning>
            <span>{clock[0]}</span>.<span>{clock[1]}</span>.<span>{clock[2]}</span>
          </time>
        </span>
      </div>

      <div className="vhs-row">
        <div className="vhs-row-head">
          <b>Siden sjekket hver natt</b>
          <span>Siste {DAYS} netter</span>
        </div>
        <div className="vhs-bars" aria-hidden="true">
          {Array.from({ length: DAYS }, (_, i) => (
            <span key={i} className={i === FIX_NIGHT ? "is-fix" : undefined} />
          ))}
        </div>
        <p className="vhs-fix">
          <i aria-hidden="true" />
          Én natt: {FIX[1][1].toLowerCase()} {FIX[1][0]}, {FIX[2][1].toLowerCase()} {FIX[2][0]}.
        </p>
      </div>

      <div className="vhs-grid">
        <div className="vhs-cell">
          <small>Oppdateringer</small>
          <b>Testet først</b>
          <span>På en kopi av siden</span>
        </div>
        <div className="vhs-cell">
          <small>Sertifikat</small>
          <b>Fornyes selv</b>
          <span>Uten at dere husker det</span>
        </div>
      </div>
    </div>
  );
}
