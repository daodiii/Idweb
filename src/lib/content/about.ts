import { quoteSentence, type Testimonial } from "@/lib/home/testimonials";

/**
 * Om oss as a long read in chapters: who builds (the hero sentence), the three names the agency has had, then four
 * chapters that each open on one client's own sentence and say what it means for a new customer. Every quoted sentence
 * goes through quoteSentence, so it is always the client's own wording. No years, numbers or people beyond what is
 * written here: the only date the repo holds is the rename in December 2026.
 */

export const ABOUT_HERO = {
  /** Set around the painted strip: «Du snakker med» [the winter fjord] «den som bygger.» */
  before: "Du snakker med",
  after: "den som bygger.",
  lede:
    "Ilyas Solutions er et webbyrå i Oslo. Den du snakker med første gang, er den som lager forslaget og bygger nettsiden. Kundene forteller resten.",
} as const;

/** The agency's names in order. Only the last has a date in the repo. */
export const ABOUT_NAMES = [
  { name: "IDweb", note: "Navnet da kundene på denne siden skrev til oss." },
  { name: "Nidus", note: "Et kort mellomspill." },
  { name: "Ilyas Solutions", note: "Fra desember 2026." },
] as const;

export const ABOUT_STORY = {
  heading: "Tre navn, den samme som bygger.",
  paragraphs: [
    "Vi startet Ilyas Solutions, som het IDweb og senere Nidus fram til desember 2026, fordi for mange bedrifter betalte for nettsider som aldri ga noe tilbake: pene sider ingen fant, og dyre løsninger ingen forsto.",
    "I dag lager vi nettsider, timebestilling, nettbutikker, kundeportaler og AI-chatboter for norske bedrifter. Navnet er nytt. Måten vi jobber på er den samme: du snakker med den som bygger.",
  ],
} as const;

export type AboutChapter = {
  client: Testimonial["id"];
  name: string;
  theme: string;
  quote: string;
  title: string;
  text: string;
};

export const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    client: "centerrahma",
    name: "Center Rahma",
    theme: "Initiativ",
    quote: quoteSentence("centerrahma", "De var proaktive og løsningsorienterte gjennom hele prosessen."),
    title: "Vi kommer med forslagene.",
    text: "Du skal ikke måtte dra prosjektet selv. Vi foreslår løsninger, sier fra når noe kan gjøres bedre, og svarer raskt når du lurer på noe.",
  },
  {
    client: "iqra",
    name: "Iqra Senter",
    theme: "Trygghet",
    quote: quoteSentence("iqra", "Ilyas Solutions tok det derfra."),
    title: "Du trenger ikke ha alle svarene.",
    text: "De fleste vet bare at nettsiden ikke fungerer. Det holder. Vi stiller spørsmålene, kommer med ideer og drar prosessen fremover.",
  },
  {
    client: "ringebu",
    name: "Ringebu Tannlegesenter",
    theme: "Eget uttrykk",
    quote: quoteSentence("ringebu", "En autentisk nettside som representerer byen og yrket vårt."),
    title: "Ingen maler.",
    text: "Hver side starter på et blankt ark og skal ligne bedriften, ikke oss. Kongsvinger Tannhelse fikk byen sin tegnet inn i forsiden, slik den ser ut fra festningen.",
  },
  {
    client: "brobekk",
    name: "Brobekk Legekontor",
    theme: "Oversikt",
    quote: quoteSentence(
      "brobekk",
      "De gjorde hele prosessen enkel og oversiktlig, kom med gode forslag underveis og tok ansvar for både design og funksjonalitet.",
    ),
    title: "Alt er avtalt før vi starter.",
    text: "Du ser hva som er med, hva som er valgt bort og hva det koster, før vi skriver en linje kode. Og vi blir med videre etter lansering.",
  },
];

/** The Center Rahma chapter's proof: what taking the initiative means in practice. */
export const ABOUT_INITIATIVE = ["Du snakker direkte med den som bygger", "Forslag til forbedringer underveis"] as const;

/** Steps in the Iqra chapter: how a project gets going when the client does not yet know what they need. */
export const ABOUT_START_STEPS = [
  { title: "Du forteller", text: "om bedriften" },
  { title: "Vi foreslår", text: "løsningen" },
  { title: "Du godkjenner", text: "før vi bygger" },
] as const;

/** The agreement card in the Brobekk chapter; the same terms the homepage promises. */
export const ABOUT_TERMS = [
  { label: "Pris", value: "Fast, avtalt før vi starter" },
  { label: "Bindingstid", value: "Ingen" },
  { label: "Etter lansering", value: "Hjelp når du trenger det" },
] as const;

export const ABOUT_WHO = {
  heading: "Fra første melding til lansert side.",
  lede: "Kundene skriver «de». Slik ser det ut i praksis: én melding inn, ett svar tilbake, og en nettside som blir til mens du følger med. Trykk deg gjennom.",
  legal: "Ilyas Solutions er et enkeltpersonforetak drevet av Daod Ilyas, org.nr 837 228 972.",
} as const;

export const ABOUT_SOURCES = {
  heading: "Hele sitatene.",
  note: "Slik kundene skrev dem til oss da vi het IDweb. Det eneste vi har endret, er navnet.",
} as const;

export const ABOUT_CTA = {
  /** Set around the same painted strip as the hero: «Snakk med» [the winter fjord] «den som bygger.» */
  before: "Snakk med",
  after: "den som bygger.",
  description: "Book en gratis prat. Du trenger ikke vite hva du trenger, det finner vi ut sammen.",
  buttonText: "Book en gratis prat",
} as const;
