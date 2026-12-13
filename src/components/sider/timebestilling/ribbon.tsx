import type { CSSProperties } from "react";

/**
 * The page's signature: one day from 00 to 24 as a ribbon. Night hours are navy, the day is the booking tile's yellow, and the
 * example bookings hang from the ribbon at the minute they were made. Bjølsen Fysioterapi and the people are made up, and the
 * caption says so.
 */
type Drop = { at: number; time: string; name: string; what: string; lane: 1 | 2; side: "l" | "r"; nudge: number };

const DROPS: readonly Drop[] = [
  { at: 1 + 12 / 60, time: "01.12", name: "Sara Nilsen", what: "Første konsultasjon, ons 09:00", lane: 1, side: "r", nudge: 0 },
  { at: 10 + 52 / 60, time: "10.52", name: "Kari Nilsen", what: "Oppfølging, tor 12:00", lane: 1, side: "r", nudge: 0 },
  { at: 22 + 14 / 60, time: "22.14", name: "Jon Berg", what: "Oppfølging, tir 13:30", lane: 1, side: "l", nudge: -44 },
  { at: 23 + 47 / 60, time: "23.47", name: "Ida Larsen", what: "Første konsultasjon, tir 10:30", lane: 2, side: "l", nudge: 4 },
];

const HOURS = ["00", "03", "06", "09", "12", "15", "18", "21", "24"];

export function DayRibbon() {
  return (
    <figure className="tbs-rib" aria-labelledby="tbs-rib-cap">
      <div className="tbs-rib-stage" data-ui="">
        <ol className="tbs-drops" aria-label="Bestillinger dette døgnet">
          {DROPS.map((d, i) => (
            <li
              key={d.time}
              className={`tbs-drop lane-${d.lane} side-${d.side}`}
              style={{ "--at": d.at / 24, "--i": i, "--nudge": `${d.nudge}px` } as CSSProperties}
            >
              <span className="tbs-tag">
                <b>{d.time}</b>
                <span>
                  <strong>{d.name}</strong>
                  {d.what}
                </span>
              </span>
              <i className="tbs-stem" aria-hidden="true" />
            </li>
          ))}
        </ol>
        <div className="tbs-band" aria-hidden="true">
          <span className="tbs-night tbs-n1">Dere sover</span>
          <span className="tbs-day">Dere er på jobb</span>
          <span className="tbs-night tbs-n2" />
        </div>
        <div className="tbs-hours" aria-hidden="true">
          {HOURS.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      </div>
      <figcaption id="tbs-rib-cap">Eksempel: ett døgn hos Bjølsen Fysioterapi, en oppdiktet klinikk. Tre av timene ble bestilt mens klinikken var stengt.</figcaption>
    </figure>
  );
}
