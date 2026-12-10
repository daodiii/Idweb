/**
 * Copy for the «Annonsering» page (Google search ads and Meta ads). Ilyas Solutions starts its first ads client in January 2027, so
 * the page shows how the work is done and no results; client numbers go in only from real accounts, with permission.
 * The example business in the pictures (Brattvik Elektro) is made up and labelled as an example.
 */
import type { FAQ } from "@/types";

export const PROMISES = ["Google-søk, Facebook og Instagram", "Egen landingsside for annonsen", "Rapport hver måned"] as const;

export const STEPS = [
  ["Annonsen vises", "På Google når noen søker etter det dere gjør, og på Facebook og Instagram for folk i området."],
  ["Kunden klikker", "Klikket går rett til en side laget for den annonsen, med det kunden lette etter."],
  ["Kunden tar kontakt", "Skjemaet er kort, og det er lett å ringe fra mobilen."],
  ["Dere ser hva som virker", "Vi måler hvilke annonser som gir henvendelser, og dere ser det i rapporten."],
] as const;

export const CHANNELS = [
  ["Google", "Når folk leter nå", "Noen søker «elektriker bærum» fordi de trenger en i dag. Annonsen viser dere øverst mens de leter."],
  ["Facebook og Instagram", "Før de begynner å lete", "Her når dere folk i området med bilde eller video, før de har søkt etter noe."],
] as const;

export const MONTH = [
  ["Oppsett", "Vi setter opp annonsekontoen, velger søkeord og målgrupper og skriver annonsene."],
  ["Landingsside", "En egen side for annonsen, med det kunden lette etter og et kort skjema."],
  ["Måling", "Vi måler hvilke annonser som gir henvendelser, så budsjettet går dit det virker."],
  ["De første ukene", "Google og Meta trenger litt tid på å lære hvem som svarer. Vi følger tett med og justerer."],
  ["Justering hver måned", "Vi stopper det som ikke virker og gir mer til det som gjør det."],
  ["Rapport", "En kort rapport hver måned: hva det kostet, hvor mange henvendelser det ga og hva vi gjør videre."],
] as const;

export const FAQS: readonly FAQ[] = [
  { question: "Hvor mye bør vi bruke på annonser?", answer: "Det kommer an på bransjen og hvor mange henvendelser dere vil ha. Vi foreslår et budsjett når vi har sett på markedet deres, og dere bestemmer. Budsjettet kan endres fra måned til måned." },
  { question: "Google eller Facebook?", answer: "Google treffer folk som leter nå. Facebook og Instagram når folk før de leter. Mange får mest ut av begge, men vi kan godt starte med én." },
  { question: "Hvor fort virker det?", answer: "Annonsene kan vises så snart de er godkjent. De første ukene lærer Google og Meta hvem som svarer, så regn med noen uker før tallene sier noe sikkert." },
  { question: "Hvem eier annonsekontoen?", answer: "Dere. Kontoen står i bedriftens navn, og budsjettet betales rett til Google og Meta. Slutter dere hos oss, beholder dere kontoen og alt som ligger i den." },
  { question: "Må vi ha ny nettside?", answer: "Nei. Vi lager en egen landingsside for annonsen, og den kan ligge ved siden av nettsiden dere har i dag." },
  { question: "Hva koster det?", answer: "Dere får pris før vi starter, og prisen står i avtalen. Annonsebudsjettet kommer i tillegg og betales rett til Google og Meta." },
];
