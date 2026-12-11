import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { SERVICES } from "@/components/tjenester/oversikt-content";
import type { ServicePageSlug } from "@/components/tjenester/pages";
import { IndexArt } from "@/components/sider/tjenester/index-art";

/** Mostly white cards; navy for the website, light blue twice and burgundy once for the ads page's own colour. */
const TONE: Record<ServicePageSlug, "white" | "navy" | "blue" | "wine"> = {
  nettside: "navy",
  timebestilling: "white",
  nettbutikk: "blue",
  "ai-chatbot": "white",
  seo: "white",
  annonsering: "wine",
  vedlikehold: "white",
  kundeportal: "blue",
};

/**
 * All eight services as calm cards: a heading, the menu's one line, and one small piece of the service cut by the card's
 * bottom edge. The website gets the wide card. Each card is one link to the service's page.
 */
export function ServiceBento() {
  return (
    <ul className="tc-grid">
      {SERVICES.map((s) => (
        <li key={s.slug} className={`tc-card tc-${TONE[s.slug]} tc-${s.slug}`}>
          <Link href={s.href}>
            <span className="tc-text">
              <b>{s.name}</b>
              <span>{s.line}</span>
            </span>
            <span className="tc-go" aria-hidden="true">
              <Arrow />
            </span>
            <span className="tc-art" aria-hidden="true">
              <IndexArt slug={s.slug} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
