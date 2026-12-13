import { Bricolage_Grotesque, Figtree, Hanken_Grotesk, Inter, Plus_Jakarta_Sans, Young_Serif } from "next/font/google";

// Body face (a-klar.css --font): Hanken Grotesk, a free stand-in for Graphik.
// One variable file covers every weight; latin includes æ, ø and å.
export const brandFont = Hanken_Grotesk({
  variable: "--font-brand",
  subsets: ["latin"],
  display: "swap",
});

// Heading face (h1-h3 in a-klar.css): Plus Jakarta Sans, a free stand-in for Avantt.
export const headFont = Plus_Jakarta_Sans({
  variable: "--font-head",
  subsets: ["latin"],
  display: "swap",
});

// Faces of the example clients in the services section (a-klar-tjenester.css). Not preloaded: the section sits
// below the fold.
export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  weight: ["800"],
  display: "swap",
  preload: false,
});
export const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});
export const youngSerif = Young_Serif({
  variable: "--font-young",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
  preload: false,
});

// Vocura's wordmark in the logo ticker under the hero, set in the face their own site uses.
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  preload: false,
});
