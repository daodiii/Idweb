import Image from "next/image";

/**
 * One example homepage that is dressed four ways. The four businesses are made up; each gets its own face, colours, layout and
 * picture (a drawn loaf, a drawn bicycle, a crop of the studio's painted Oslo, and none at all for the hairdresser, whose site is
 * type only), so the same few facts read as four different sites. Class names carry the ms- prefix so page styles cannot leak
 * into the scene.
 */

export type TradeId = "bakeri" | "sykkel" | "tannlege" | "frisor";

export type Trade = {
  id: TradeId;
  label: string;
  name: string;
  domain: string;
  nav: readonly string[];
  title: string;
  lede: string;
  cta: string;
  second: string;
  info: string;
  /** Opening hours as schema.org writes them, shown in the code layer. */
  hours: string;
  /** what the visitor is told changed, in plain words */
  note: string;
  /** the trade's schema.org type, shown in the code layer */
  schema: string;
  /** the trade, as a search would name it */
  kind: string;
  /** the offer sheet: each page and what is on it (example) */
  offer: readonly (readonly [string, string])[];
};

export const TRADES: readonly Trade[] = [
  {
    id: "bakeri",
    label: "Bakeri",
    name: "Fjellbakst",
    domain: "fjellbakst.no",
    nav: ["Brød", "Kaker", "Om oss"],
    title: "Brød fra steinovnen.",
    lede: "Surdeig, kanelsnurrer og kaker på bestilling. Ovnen er varm fra klokka fem.",
    cta: "Se dagens bakst",
    second: "Bestill kake",
    info: "Åpent nå · til 17",
    hours: "Mo-Sa 07:00-17:00",
    note: "Varm serif, ovnsrødt og safran, brødet i en bue.",
    schema: "Bakery",
    kind: "Bakeri",
    offer: [
      ["Forside", "Åpent nå og dagens bakst, etter klokka"],
      ["Brød", "Brødene, og hva som er i dem"],
      ["Kaker", "Skjema for kakebestilling"],
      ["Om oss", "Bakerne og steinovnen"],
      ["Kontakt", "Kart, adresse og åpningstider"],
    ],
  },
  {
    id: "sykkel",
    label: "Sykkelverksted",
    name: "Kvist Sykkelverksted",
    domain: "kvistsykkel.no",
    nav: ["Service", "Priser", "Kontakt"],
    title: "Sykkelen klar til i morgen.",
    lede: "Lever før ni, hent etter fire. Fast pris på vanlig service, og vi ringer før vi bytter deler.",
    cta: "Book service",
    second: "Se priser",
    info: "Ledig i morgen 08:30",
    hours: "Mo-Fr 08:30-17:00",
    note: "Kraftig grotesk, mørk grønn og lime, delt i to.",
    schema: "BicycleStore",
    kind: "Sykkelverksted",
    offer: [
      ["Forside", "Neste ledige tid, øverst"],
      ["Service", "Hva som er med i hver pakke"],
      ["Priser", "Fast pris på vanlig service"],
      ["Bestill", "Velg dag, lever før ni"],
      ["Kontakt", "Kart og åpningstider"],
    ],
  },
  {
    id: "tannlege",
    label: "Tannlege",
    name: "Lia Tannklinikk",
    domain: "liatannklinikk.no",
    nav: ["Behandlinger", "Priser", "Om oss"],
    title: "Trygg tannlege midt i byen.",
    lede: "Undersøkelse, fyllinger og akutt-timer samme dag. Bestill på nett når det passer deg.",
    cta: "Bestill time",
    second: "Akutt-time",
    info: "Åpent til 20:00",
    hours: "Mo-Fr 08:00-20:00",
    note: "Rolig og lys, havblått, byen over teksten.",
    schema: "Dentist",
    kind: "Tannlege",
    offer: [
      ["Forside", "Bestill time og akutt-time"],
      ["Behandlinger", "Hver behandling forklart"],
      ["Priser", "Prisliste for de vanligste"],
      ["Om oss", "Tannlegene og klinikken"],
      ["Kontakt", "Kart, parkering og åpningstider"],
    ],
  },
  {
    id: "frisor",
    label: "Frisør",
    name: "Saga Frisør",
    domain: "sagafrisor.no",
    nav: ["Klipp", "Farge", "Book"],
    title: "Nytt hår til helgen.",
    lede: "Klipp, farge og styling på Grünerløkka. Åpent til ni på torsdager.",
    cta: "Finn ledig tid",
    second: "Prisliste",
    info: "Ledig i dag 18:15",
    hours: "Tu-Sa 10:00-18:00, Th 10:00-21:00",
    note: "Svart og rosa, bare skrift, så stor den får plass.",
    schema: "HairSalon",
    kind: "Frisør",
    offer: [
      ["Forside", "Ledige tider i dag"],
      ["Klipp og farge", "Hva vi gjør, og hvor lang tid det tar"],
      ["Prisliste", "Alle priser på én side"],
      ["Book", "Velg frisør og tid"],
      ["Kontakt", "Kart og åpningstider"],
    ],
  },
];

/** A sourdough round and a baguette on a board, flat, in the bakery's own colours. */
function Loaf() {
  return (
    <svg className="ms-draw" viewBox="0 0 400 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect x="0" y="0" width="400" height="400" fill="#FFB547" />
      <ellipse cx="200" cy="372" rx="190" ry="34" fill="#7A2E12" />
      <rect x="60" y="150" width="300" height="64" rx="32" transform="rotate(-24 210 182)" fill="#D7893B" />
      <path d="M118 220 140 186M168 196 190 162M218 172 240 138M268 148 290 114" stroke="#F6CF8A" strokeWidth="10" strokeLinecap="round" transform="rotate(-2 210 182)" />
      <path d="M58 352C58 262 122 214 200 214s142 48 142 138z" fill="#B8622A" />
      <path d="M58 352c0-20 4-38 12-54h260c8 16 12 34 12 54z" fill="#8E4318" />
      <path d="M128 262c28-22 116-22 144 0M110 296c40-30 140-30 180 0M150 236c18-10 82-10 100 0" stroke="#F6CF8A" strokeWidth="9" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** A bicycle, drawn in the workshop's lime on its dark green. */
function Bike() {
  return (
    <svg className="ms-draw" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="0" y="0" width="400" height="400" fill="#155A43" />
      <circle cx="110" cy="250" r="78" fill="none" stroke="#C8F25A" strokeWidth="14" />
      <circle cx="296" cy="250" r="78" fill="none" stroke="#C8F25A" strokeWidth="14" />
      <circle cx="110" cy="250" r="9" fill="#E9F5D0" />
      <circle cx="296" cy="250" r="9" fill="#E9F5D0" />
      <path d="M110 250 196 250 162 150Z M162 150 268 150 196 250 M268 150 296 250 M268 150 276 122" fill="none" stroke="#E9F5D0" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M140 136h46M262 120c14-8 30-8 40 2" fill="none" stroke="#E9F5D0" strokeWidth="13" strokeLinecap="round" />
      <circle cx="196" cy="250" r="16" fill="#C8F25A" />
    </svg>
  );
}

function Picture({ trade, priority }: { trade: Trade; priority: boolean }) {
  if (trade.id === "bakeri") return <Loaf />;
  if (trade.id === "sykkel") return <Bike />;
  if (trade.id === "tannlege")
    return <Image src="/images/bjorvika/oslo-by-1280.webp" alt="" fill sizes="(max-width: 900px) 90vw, 900px" priority={priority} />;
  return null;
}

export function MiniSite({ trade, priority = false }: { trade: Trade; priority?: boolean }) {
  return (
    <div className={`ms ms-${trade.id}`} data-ui>
      <div className="ms-chrome">
        <i />
        <i />
        <i />
        <span>{trade.domain}</span>
        <em>Eksempel</em>
      </div>
      <div className="ms-page">
        <div className="ms-nav">
          <b>{trade.name}</b>
          <span className="ms-links">
            {trade.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </div>
        <div className="ms-hero">
          {trade.id !== "frisor" && (
            <div className="ms-pic">
              <Picture trade={trade} priority={priority} />
            </div>
          )}
          <div className="ms-txt">
            <span className="ms-info">{trade.info}</span>
            <span className="ms-h">{trade.title}</span>
            <span className="ms-p">{trade.lede}</span>
            <span className="ms-btns">
              <span className="ms-b1">{trade.cta}</span>
              <span className="ms-b2">{trade.second}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
