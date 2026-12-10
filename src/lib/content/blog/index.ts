import type { BlogPost } from "@/types";
import { hvaKosterEnNettside } from "./hva-koster-en-nettside";
import { tegnPaaNyNettside } from "./tegn-paa-ny-nettside";
import { seoForNybegynnere } from "./seo-for-nybegynnere";
import { wordpressVsSkreddersydd } from "./wordpress-vs-skreddersydd";
import { vanligeFeilMedNettsiden } from "./vanlige-feil-med-nettsiden";
import { mobiloptimalisering } from "./mobiloptimalisering";
import { konverteringsoptimalisering } from "./konverteringsoptimalisering";
import { velgeRiktigWebdesignbyra } from "./velge-riktig-webdesignbyra";
import { nettbutikkGuide } from "./nettbutikk-guide";
import { googleAnalyticsGuide } from "./google-analytics-guide";
import { sosialeMedierForBedrifter } from "./sosiale-medier-for-bedrifter";
import { webdesigntrender2026 } from "./webdesigntrender-2026";
import { googleBedriftsprofilGuide } from "./google-bedriftsprofil-guide";
import { hvordanVelgeDomenenavn } from "./hvordan-velge-domenenavn";
import { nettsideSomGenerererLeads } from "./nettside-som-genererer-leads";
import { NEWS_POSTS } from "./nyheter/generated";

/** Hand-written guides, sorted by publishedDate descending (newest first). */
const GUIDES: BlogPost[] = [
  nettsideSomGenerererLeads,
  hvordanVelgeDomenenavn,
  googleBedriftsprofilGuide,
  webdesigntrender2026,
  konverteringsoptimalisering,
  velgeRiktigWebdesignbyra,
  wordpressVsSkreddersydd,
  googleAnalyticsGuide,
  seoForNybegynnere,
  mobiloptimalisering,
  tegnPaaNyNettside,
  vanligeFeilMedNettsiden,
  sosialeMedierForBedrifter,
  hvaKosterEnNettside,
  nettbutikkGuide,
];

/** Guides plus approved news posts from ./nyheter, newest first. The sort is stable, so same-day guides keep their order. */
export const BLOG_POSTS: BlogPost[] = [...NEWS_POSTS, ...GUIDES].sort((a, b) =>
  b.publishedDate.localeCompare(a.publishedDate),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}
