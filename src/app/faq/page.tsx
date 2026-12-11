import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SEO } from "@/lib/content/seo";
import { FAQ_GROUPS, FAQ_PAGE, FAQS } from "@/lib/content/faq";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { JournalCta } from "@/components/sider/blogg/journal-cta";
import "@/styles/sider/blogg.css";
import "@/styles/sider/faq.css";

export const metadata: Metadata = pageMetadata({ title: SEO.faq.title, description: SEO.faq.description, path: "/faq" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Vanlige spørsmål", href: "/faq" },
];

/**
 * /faq: ten questions a buyer asks before signing, set as plain reading in the blog's family. Three groups marked with a
 * colour dot (price, how we work, after launch), every answer open on the page so nothing needs a click, the group name
 * beside its questions, and the journal's navy band to close.
 */
export default function FaqPage() {
  return (
    <div className="ka pg-faq">
      <FaqJsonLd faqs={FAQS} />
      <BreadcrumbJsonLd items={CRUMBS} />

      <header className="fq-head wrap">
        <nav className="crumbs" aria-label="Brødsmuler">
          <ol>
            <li>
              <Link href="/">Hjem</Link>
            </li>
            <li aria-current="page">Vanlige spørsmål</li>
          </ol>
        </nav>
        <h1>{FAQ_PAGE.headline}</h1>
        <p className="fq-lede">{FAQ_PAGE.subheadline}</p>
        <nav className="fq-jump" aria-label="Grupper">
          {FAQ_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              <span className="fq-dot" style={{ background: g.colour }} aria-hidden="true" />
              {g.title}
              <span className="fq-n">{g.items.length}</span>
            </a>
          ))}
        </nav>
      </header>

      {FAQ_GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="fq-group" aria-labelledby={`${g.id}-h`}>
          <div className="wrap fq-group-g">
            <h2 id={`${g.id}-h`}>
              <span className="fq-dot" style={{ background: g.colour }} aria-hidden="true" />
              {g.title}
            </h2>
            <dl className="fq-list">
              {g.items.map((f) => (
                <div key={f.question} className="fq-item">
                  <dt>{f.question}</dt>
                  <dd>{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}

      <JournalCta
        title="Står ikke spørsmålet ditt her?"
        text="Skriv eller ring, så får du et konkret svar innen 24 timer. Uforpliktende og uten salgsprat."
        button="Ta kontakt"
      />
    </div>
  );
}
