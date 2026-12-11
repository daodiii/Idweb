/**
 * The four made-up businesses the nettside page's examples use: the offer sheet, the search result and the code card read their
 * name, domain, pages and opening hours from here.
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
