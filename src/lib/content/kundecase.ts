/* Case pages under /referanser/<slug>. Every picture is a screenshot of the client's own site: the step pictures from
   17 Oct 2026, the full-length front pages (forside-pc, forside-mobil) from 11 Dec 2026. Every sentence about what was
   built is traced to the client's repo (automk, kongsvinger-tannhelse). */

export type CaseStep = {
  /** File in /images/kunder/<slug>/, without .webp (1600×1000). */
  img: string;
  title: string;
  text: string;
  /** Where this part sits on the front page, in CSS px from the top of the capture at 1440 and at 390 wide.
      Steps with a place are pinned beside the walkthrough; the others are shown under «Inne på siden». */
  home?: [pc: number, mobil: number];
};

export type ClientCase = {
  slug: string;
  name: string;
  /** The hero sentence, also the page's h1. */
  headline: string;
  lede: string;
  /** The host shown in the browser bar above the hero and in the captions. */
  host: string;
  /** The live site, linked from the hero. */
  url: string;
  steps: CaseStep[];
  /** The client's own brand colour: the hero and the walkthrough sit on it (as on the homepage's case cards). */
  colour: string;
  /** What they are and where, as the homepage's work section says it. */
  trade: string;
  /** Height of the front-page captures in CSS px (1440 and 390 wide), to turn «home» offsets into fractions. */
  homeHeight: [pc: number, mobil: number];
  /** What a visitor never sees but the site does for the client. */
  behind: string[];
  metaTitle: string;
  metaDescription: string;
};

export const CASES: ClientCase[] = [
  {
    slug: "mk-auto",
    name: "MK Auto",
    headline: "Et showroom på nett.",
    lede: "MK Auto selger håndplukkede bruktbiler fra et lokale i Oslo. Siden skulle kjennes som å gå inn døra der: mørkt lokale, røde detaljer og bilene i front.",
    host: "mk-auto.no",
    url: "https://mk-auto.no",
    colour: "#151010",
    trade: "Bruktbilforhandler i Oslo",
    homeHeight: [5718, 7306],
    steps: [
      { img: "fire-maater", title: "Fire måter å bytte bil på", text: "Kjøp, salg, kommisjon og innbytte har hver sin inngang fra forsiden og hver sin side.", home: [960, 880] },
      { img: "bilside", title: "En egen side for hver bil", text: "Bilder, pris, nøkkeltall og utstyr. Meldingen kunden sender, vet hvilken bil den gjelder. Solgte biler får et tydelig stempel." },
      { img: "alle-biler", title: "Hele lageret på én side", text: "Søk på modell, filtrer på merke og karosseri, og sorter med de nyeste først. De samme bilene ligger på Finn." },
      { img: "bilsok", title: "Fant du ikke bilen?", text: "Kunden forteller hva de ser etter, så leter MK Auto. Merke, modell, karosseri og makspris i ett skjema.", home: [3480, 3660] },
      { img: "omtaler", title: "Kundenes egne ord", text: "Omtalene på forsiden er skrevet av kunder som har kjøpt bil der.", home: [4460, 5160] },
      { img: "selg-bilen", title: "Vi kjøper bilen din", text: "En egen side for dem som vil selge, med tre steg og et skjema for bilen." },
      { img: "om-oss", title: "Et sted bilfolk trives", text: "Om oss forteller hvem de er, og inviterer innom for å prate bil." },
    ],
    behind: [
      "Hver bilside forteller Google hvilken bil det er og hva den koster.",
      "Kartet over sidene til Google lages ut fra bilene på lager.",
      "Skjemaene sender rett til e-posten deres.",
      "Statistikk bare når den besøkende har sagt ja.",
    ],
    metaTitle: "MK Auto: et showroom på nett",
    metaDescription: "Slik laget vi nettsiden til MK Auto, bruktbilforhandleren i Oslo: en egen side for hver bil, hele lageret med filter, bilsøk og salg av bilen din.",
  },
  {
    slug: "kongsvinger-tannhelse",
    name: "Kongsvinger Tannhelse",
    headline: "Tannlegen ved Glomma.",
    lede: "Kongsvinger Tannhelse er tannlegene Hafthun og Zia i Fjellgata 4. Den nye siden viser byen fra festningen, om klinikken er åpen akkurat nå, og alle behandlingene forklart på vanlig norsk.",
    host: "kongsvingertannhelse.no",
    url: "https://www.kongsvingertannhelse.no",
    colour: "#1F3D45",
    trade: "Tannlege i Kongsvinger",
    homeHeight: [6237, 7735],
    steps: [
      { img: "festningen", title: "Byen fra festningen", text: "Kongsvinger er tegnet slik den ser ut fra festningen, med Glomma og brua. Nederst på hver side er det kveld over brua.", home: [420, 560] },
      { img: "folderen", title: "Behandlingene som en folder", text: "Forsiden bretter ut de vanligste behandlingene, hver med sin egen tegning.", home: [1020, 900] },
      { img: "behandlinger", title: "Alle 25 behandlingene", text: "En oppslagsbok med søk, delt i ordinære, akutte og estetiske behandlinger." },
      { img: "tannimplantat", title: "Tegnet steg for steg", text: "23 behandlinger har sin egen side, med tegninger i egen farge som viser hva som skjer i stolen." },
      { img: "teamet", title: "Folkene først", text: "Tannlegene og tannpleieren med navn og bilde, og det klinikken står for.", home: [2050, 3220] },
      { img: "rad-og-tips", title: "Råd og tips", text: "Artikler for pasienter, fra vondt i tanna til hva Helfo dekker.", home: [3520, 4560] },
      { img: "kontakt", title: "Et brev til klinikken", text: "Kontaktskjemaet er skrevet som et brev, med poststempel. Akutt tannpine står først, med telefonnummeret.", home: [4420, 5170] },
    ],
    behind: [
      "Alt innholdet fra den gamle siden er hentet og skrevet om på vanlig norsk.",
      "Lenker til den gamle siden sender folk videre til riktig ny side.",
      "«Åpent nå» regnes ut fra åpningstidene, også på helligdager.",
      "Delingsbilde, metadata og personvernside er på plass.",
    ],
    metaTitle: "Kongsvinger Tannhelse: tannlegen ved Glomma",
    metaDescription: "Slik laget vi nettsiden til Kongsvinger Tannhelse: byen tegnet fra festningen, åpent nå, og alle 25 behandlingene forklart på vanlig norsk.",
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);

/** The client after this one, for «Neste» at the bottom of the page. */
export const nextCase = (slug: string) => CASES[(CASES.findIndex((c) => c.slug === slug) + 1) % CASES.length];
