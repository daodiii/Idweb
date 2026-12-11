import type { ServicePageSlug } from "@/components/tjenester/pages";

/** Each service's colour field: the homepage bento's colours, navy for the website itself and burgundy for ads (its own page). */
export const FIELD: Record<ServicePageSlug, { bg: string; ink: string }> = {
  nettside: { bg: "#132646", ink: "#FFFFFF" },
  timebestilling: { bg: "#FFC933", ink: "#132646" },
  nettbutikk: { bg: "#86C8F7", ink: "#132646" },
  "ai-chatbot": { bg: "#3DBE78", ink: "#132646" },
  seo: { bg: "#FFC933", ink: "#132646" },
  annonsering: { bg: "#7E1D3C", ink: "#FFFFFF" },
  vedlikehold: { bg: "#3DBE78", ink: "#132646" },
  kundeportal: { bg: "#86C8F7", ink: "#132646" },
};
