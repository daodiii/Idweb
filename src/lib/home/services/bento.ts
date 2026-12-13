/**
 * The homepage services bento: seven services as tiles of mixed sizes, each on its own field of strong colour and each
 * with the service's animated example (the scenes and live demos in data.ts, and the chat window from the chatbot page).
 * The website itself has no tile: the hero and the client cases below already show that we make websites. Names and the one line per service are the menu's own (lib/home/nav-links.ts), so the homepage, the menu and
 * /tjenester say the same thing.
 *
 * Four clear colours (yellow, light blue, green, burgundy) are set so no two neighbours share one, at any width; the
 * white examples sit on them like prints on coloured card. The grid sits in a deep navy box (a-klar-crisp.css). Yellow,
 * light blue and green carry navy text (6.3:1 or more); burgundy, white.
 */
import { LINKS } from "@/lib/home/nav-links";
import type { ServiceKey } from "@/lib/home/services/data";

export type BentoKey = ServiceKey | "chat";

export type BentoTile = {
  k: BentoKey;
  name: string;
  line: string;
  href: string;
  tint: string;
  /** set when the tile shows an animated example (scene or live demo) */
  example?: boolean;
  /** a dark field, set in white */
  dark?: boolean;
};

const YELLOW = "#FFC933";
const BLUE = "#86C8F7";
const GREEN = "#3DBE78";
const BURGUNDY = "#7E1D3C";
const DARK = new Set([BURGUNDY]);

const MENU = Object.fromEntries((LINKS[0].children ?? []).map((c) => [c.href, c]));

const tile = (k: BentoKey, href: string, tint: string, example = true, line?: string): BentoTile => {
  const m = MENU[href];
  return { k, name: m?.label ?? href, line: line ?? m?.text ?? "", href, tint, example, dark: DARK.has(tint) };
};

/** Order is the reading order and the grid order (a-klar-tjenester.css places each by its key). */
export const BENTO: BentoTile[] = [
  tile("portal", "/tjenester/kundeportal", BLUE),
  tile("booking", "/tjenester/timebestilling", YELLOW),
  tile("chat", "/tjenester/ai-chatbot", GREEN),
  tile("ads", "/tjenester/annonsering", BURGUNDY),
  tile("shop", "/tjenester/nettbutikk", BLUE),
  tile("seo", "/tjenester/seo", YELLOW),
  tile("ops", "/tjenester/vedlikehold", GREEN),
];
