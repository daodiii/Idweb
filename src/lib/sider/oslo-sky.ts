/**
 * The Oslo hour for /kontakt: which painting of the fjord matches the light outside right now, the clock, and whether
 * the phone is open (hverdager 08–17, as the page says; public holidays are not known here).
 *
 * The light follows the real sun, not fixed hours: sunrise and sunset are worked out for Oslo (59.91 N, 10.75 E) and
 * today's date with the standard declination formula, so a December afternoon at 16:30 is night and a June evening
 * at 21:00 is still day. Good to about ten minutes, which is plenty for choosing a picture.
 *
 * osloSky must stay self-contained (no imports, no other functions from this file): the page also inlines its source
 * as a tiny script that sets the painting before first paint, so the picture never flashes from day to night.
 */

export type Sky = "dag" | "natt" | "morgen";

export type OsloNow = {
  sky: Sky;
  /** True between sunset and midnight-ish: the low warm light is the evening's, not the morning's. */
  evening: boolean;
  hh: number;
  mm: number;
  /** 0 = Sunday … 6 = Saturday, in Oslo. */
  weekday: number;
  /** Phone open: Monday–Friday 08:00–17:00 Oslo time. */
  open: boolean;
};

export function osloSky(now: Date): OsloNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = function (t: string) {
    for (let i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value;
    return "";
  };
  const y = +get("year"), mo = +get("month"), d = +get("day"), hh = +get("hour") % 24, mm = +get("minute");
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  // Oslo's offset from UTC right now, in hours (1 in winter, 2 in summer)
  const offset = (Date.UTC(y, mo - 1, d, hh, mm) - Math.floor(now.getTime() / 60000) * 60000) / 3600000;
  const start = Date.UTC(y, 0, 0);
  const n = Math.round((Date.UTC(y, mo - 1, d) - start) / 86400000);
  const rad = Math.PI / 180;
  const decl = 23.44 * Math.sin(rad * (360 / 365) * (n + 284));
  const lat = 59.91 * rad;
  const cosH = (Math.sin(-0.833 * rad) - Math.sin(lat) * Math.sin(decl * rad)) / (Math.cos(lat) * Math.cos(decl * rad));
  const half = (Math.acos(Math.max(-1, Math.min(1, cosH))) / rad) / 15;
  const noon = 12 - 10.75 / 15 + offset;
  const rise = noon - half, set = noon + half, t = hh + mm / 60;
  let sky: Sky = "natt";
  let evening = false;
  if (t >= rise - 1 && t < rise + 1.5) sky = "morgen";
  else if (t >= rise + 1.5 && t < set - 1) sky = "dag";
  else if (t >= set - 1 && t < set + 0.75) {
    sky = "morgen";
    evening = true;
  }
  const open = weekday >= 1 && weekday <= 5 && t >= 8 && t < 17;
  return { sky: sky, evening: evening, hh: hh, mm: mm, weekday: weekday, open: open };
}

/** The inline script: sets data-sky on the element with this id before the page paints. */
export function skyScript(id: string): string {
  return `(function(){try{var s=(${osloSky.toString()})(new Date());var e=document.getElementById(${JSON.stringify(id)});if(e){e.setAttribute("data-sky",s.sky);if(s.evening)e.setAttribute("data-evening","");}}catch(e){}})();`;
}

const DAYS = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];

export const pad = (n: number) => String(n).padStart(2, "0");

/** When the phone opens next, said the way a person would: «kl. 08», «i morgen kl. 08», «mandag kl. 08». */
export function nextOpening(o: OsloNow): string {
  const t = o.hh + o.mm / 60;
  if (o.weekday >= 1 && o.weekday <= 5 && t < 8) return "kl. 08 i dag";
  let day = (o.weekday + 1) % 7;
  let ahead = 1;
  while (day === 0 || day === 6) {
    day = (day + 1) % 7;
    ahead++;
  }
  return ahead === 1 ? "i morgen kl. 08" : `${DAYS[day]} kl. 08`;
}

/** «i morgen kl. 05:42»: the latest time a message sent now is answered, from «Svar innen 24 timer». */
export function answerBy(o: OsloNow): string {
  return `i morgen kl. ${pad(o.hh)}:${pad(o.mm)}`;
}

/** What the painting shows, in words, for the hero's line under the clock. */
export function skyWords(o: OsloNow): string {
  if (o.sky === "natt") return "Det er mørkt over fjorden.";
  if (o.sky === "dag") return "Det er lyst over fjorden.";
  return o.evening ? "Sola går ned over fjorden." : "Det lysner over fjorden.";
}
