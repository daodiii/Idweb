import { Bricolage_Grotesque, Figtree, Inter, Schibsted_Grotesk, Young_Serif } from "next/font/google";

// The site's one face (a-klar.css --font): Schibsted Grotesk, the Nidus brand face (selgenettside/nidus-brand-v2).
// One variable file covers every weight; latin includes æ, ø and å.
export const brandFont = Schibsted_Grotesk({
  variable: "--font-brand",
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
