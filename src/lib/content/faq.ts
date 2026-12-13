import type { FAQ } from "@/types";

export const FAQ_PAGE = {
  headline: "Vanlige spørsmål",
  subheadline: "Det folk lurer på før de bestiller en nettside. Finner du ikke svaret, skriv eller ring, så svarer vi innen 24 timer.",
} as const;

/** One group of questions, marked on the page with a colour dot like the blog's categories. */
export type FaqGroup = { id: string; title: string; colour: string; items: FAQ[] };

/**
 * The questions a buyer asks before signing, grouped by when they ask them. Every fact here matches the service pages and
 * /vilkar: fixed price before work starts, 50/50 payment, drift from 790 kr/mnd, nightly backups, one month's notice.
 */
export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "pris",
    title: "Pris og betaling",
    colour: "#FFC933",
    items: [
      {
        question: "Hva koster en nettside?",
        answer:
          "Det avhenger av hvor mange sider du trenger og hvilke funksjoner som skal med, som timebestilling eller nettbutikk. Du får en fast pris etter en gratis samtale, før vi starter, og den endrer seg ikke underveis med mindre du selv ber om mer.",
      },
      {
        question: "Hva er med i prisen?",
        answer:
          "Design, utvikling, tilpasning til mobil, grunnleggende SEO og kontaktskjema. Domene og hosting avtaler vi for seg, eller som en del av driftsavtalen. Står noe utenfor, står det i tilbudet.",
      },
      {
        question: "Hvordan betaler jeg?",
        answer: "50 % ved oppstart og 50 % ved lansering. Driftsavtalen faktureres månedlig.",
      },
    ],
  },
  {
    id: "prosess",
    title: "Slik jobber vi",
    colour: "#86C8F7",
    items: [
      {
        question: "Hvor lang tid tar det?",
        answer:
          "En enkel bedriftsnettside tar som regel rundt 2 uker. Større sider med flere undersider og funksjoner tar 4–6 uker. Du får en tidsplan når vi starter.",
      },
      {
        question: "Hva trenger dere fra meg?",
        answer:
          "Til tilbudet: litt om bedriften, hva siden skal få til, og gjerne et par nettsider du liker. Når vi starter: logo, bilder og tekster. Mangler noe, hjelper vi deg med det.",
      },
      {
        question: "Jeg har en nettside fra før. Kan dere forbedre den?",
        answer: "Ja. Vi ser på den du har og sier ærlig om det lønner seg å forbedre den eller bygge ny.",
      },
      {
        question: "Jobber dere med bedrifter utenfor Oslo?",
        answer: "Ja, i hele Norge. Alt kan gjøres på videomøte, e-post og telefon.",
      },
    ],
  },
  {
    id: "etter",
    title: "Etter lansering",
    colour: "#3DBE78",
    items: [
      {
        question: "Må jeg ha driftsavtale?",
        answer:
          "Nei, men uten en må noen andre holde siden oppdatert. Driftsavtalen koster fra 790 kr i måneden eks. mva. Da oppdaterer vi, tar sikkerhetskopi hver natt, følger med på at siden virker og gjør små endringer når du sender en melding.",
      },
      {
        question: "Kan jeg endre innholdet selv?",
        answer:
          "Med driftsavtale sender du en melding, så gjør vi endringen. Du kan også endre selv, men det krever at du jobber i koden, med GitHub. Vi har ikke et enklere redigeringsverktøy i dag.",
      },
      {
        question: "Er det bindingstid?",
        answer: "Nei. Driftsavtalen kan sies opp med én måneds varsel. Nettsiden er din: du eier innholdet, designet og koden.",
      },
    ],
  },
];

/** All questions in page order, for the FAQPage JSON-LD. */
export const FAQS: FAQ[] = FAQ_GROUPS.flatMap((g) => g.items);
