import type { BlogPost, BlogSection } from "@/types";

/** A cover colour: the field and the ink that reads on it. Only the homepage's strong fields and navy. */
export interface CoverColour {
  bg: string;
  ink: string;
}

const YELLOW: CoverColour = { bg: "#FFC933", ink: "#132646" };
const BLUE: CoverColour = { bg: "#86C8F7", ink: "#132646" };
const GREEN: CoverColour = { bg: "#3DBE78", ink: "#132646" };
const BURGUNDY: CoverColour = { bg: "#7E1D3C", ink: "#FFFFFF" };
const NAVY: CoverColour = { bg: "#132646", ink: "#FFFFFF" };

/** Each topic keeps one colour, so a reader learns them; a topic that does not exist yet gets one from its name. */
const BY_CATEGORY: Record<string, CoverColour> = {
  SEO: GREEN,
  Markedsføring: BURGUNDY,
  Design: BLUE,
  Nettbutikk: BLUE,
  Priser: YELLOW,
  Tips: YELLOW,
  Teknologi: NAVY,
  Verktøy: GREEN,
};
const CYCLE = [YELLOW, BLUE, GREEN, BURGUNDY, NAVY];

export function coverColour(post: Pick<BlogPost, "category" | "slug">): CoverColour {
  const fixed = BY_CATEGORY[post.category];
  if (fixed) return fixed;
  let h = 0;
  for (const c of post.category || post.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return CYCLE[h % CYCLE.length];
}

/** «30. mars 2026». Falls back to the raw string if the date cannot be read. */
export function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat("nb-NO", { day: "numeric", month: "long", year: "numeric" }).format(parsed);
  } catch {
    return iso;
  }
}

/** Topics in the order they first appear (newest first), with their counts. */
export function topics(posts: readonly BlogPost[]): { name: string; count: number }[] {
  const seen = new Map<string, number>();
  for (const p of posts) seen.set(p.category, (seen.get(p.category) ?? 0) + 1);
  return [...seen].map(([name, count]) => ({ name, count }));
}

/** URL-safe ids for the article's h2s, unique even when two headings read the same. */
export function headingIds(sections: readonly BlogSection[]): (string | undefined)[] {
  const used = new Map<string, number>();
  return sections.map((s) => {
    if (!s.heading) return undefined;
    const base =
      s.heading
        .toLocaleLowerCase("nb-NO")
        .replace(/æ/g, "ae")
        .replace(/ø/g, "o")
        .replace(/å/g, "a")
        .normalize("NFKD")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/[\s_]+/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 60) || "del";
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  });
}

/** Sentences that open on a word pointing back at the one before («Uten dem …», «Dette …») do not stand alone. */
const LEANS_BACK = /^(\S+\s)?(dem|det|dette|disse|den|de|derfor|men|og|slik|her|der|da|så|også|samtidig|årsaken|noen)(?=[\s,])/i;

/**
 * The pull quote: a sentence from the article itself, never written for it. The rule: in the middle third of the
 * sections, the first sentence of 70–150 characters that is not a question and does not lean on the sentence
 * before. Returns the sentence and the index of the section it is shown after (one past its own section, so it never sits right under its source), or null when no sentence qualifies (short posts get none).
 */
export function pullQuote(sections: readonly BlogSection[]): { text: string; after: number } | null {
  if (sections.length < 5) return null;
  const from = Math.floor(sections.length / 3);
  const to = Math.ceil((sections.length * 2) / 3);
  for (let i = from; i < to; i++) {
    for (const p of sections[i].paragraphs) {
      const sentences = p.match(/[^.!?]+[.!]/g) ?? [];
      for (const raw of sentences) {
        const s = raw.trim();
        if (s.length >= 70 && s.length <= 150 && !/[`[\]:]/.test(s) && /^[A-ZÆØÅ]/.test(s) && !LEANS_BACK.test(s)) return { text: s, after: Math.min(i + 1, sections.length - 1) };
      }
    }
  }
  return null;
}
