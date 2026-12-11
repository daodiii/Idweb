import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SEO } from "@/lib/content/seo";
import { FAQ_PAGE, FAQS } from "@/lib/content/faq";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { FaqIndex } from "@/components/sider/faq/faq-index";
import "@/styles/sider/faq.css";

export const metadata: Metadata = pageMetadata({ title: SEO.faq.title, description: SEO.faq.description, path: "/faq" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Vanlige spørsmål", href: "/faq" },
];

/** The short version: five facts taken from the answers below, set as a poster for people who scan. */
const SHORT = [
  { big: "Fastpris", small: "før vi starter" },
  { big: "2 uker", small: "som regel, for en enkel bedriftsnettside" },
  { big: "Ingen binding", small: "si opp med én måneds varsel" },
  { big: "50 / 50", small: "ved oppstart og ved lansering" },
  { big: "Din kode", small: "du eier alt innhold, design og kode" },
];

/**
 * /faq: «the questions people really ask before they buy». A waterline head (white over the yellow index band), the
 * question index with its live count and search (FaqIndex), the answers as filled tiles beside a sticky heading, the
 * short version as a navy poster and one phrase as the closing button.
 */
export default function FaqPage() {
  return (
    <div className="ka pg-faq">
      <FaqJsonLd faqs={FAQS} />
      <BreadcrumbJsonLd items={CRUMBS} />

      <header className="fq-head">
        <div className="wrap fq-head-top">
          <nav className="crumbs" aria-label="Brødsmuler">
            <ol>
              <li>
                <Link href="/">Hjem</Link>
              </li>
              <li aria-current="page">Vanlige spørsmål</li>
            </ol>
          </nav>
          <h1>
            <span className="fq-l">
              <span>Vanlige</span>
            </span>{" "}
            <span className="fq-l">
              <span>spørsmål</span>
            </span>
          </h1>
        </div>
        <div className="wrap fq-head-foot">
          <p className="fq-say">Alt du lurer på, besvart uten omveier.</p>
          <p className="fq-sub">{FAQ_PAGE.subheadline}</p>
        </div>
      </header>

      <FaqIndex faqs={FAQS} />

      <section className="fq-poster" aria-labelledby="fq-kort-h">
        <div className="wrap">
          <h2 id="fq-kort-h">Kortversjonen, for deg som skummer.</h2>
          <ul>
            {SHORT.map((s) => (
              <li key={s.big}>
                <b>{s.big}</b>
                <span>{s.small}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fq-end" aria-labelledby="fq-end-h">
        <div className="wrap">
          <Link href="/kontakt" className="fq-end-band">
            <span className="fq-end-top">
              <span id="fq-end-h">Spørsmålet ditt ikke her? Skriv eller ring, så får du et konkret svar innen 24 timer.</span>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M12 36 36 12M16 12h20v20" />
              </svg>
            </span>
            <span className="fq-end-word">Spør oss</span>
          </Link>
          <p className="fq-end-reach">
            <span>Uforpliktende og uten salgsprat.</span>
            <a href="mailto:hei@ilyassolutions.no">hei@ilyassolutions.no</a>
            <a href="tel:+4798406164">+47 984 06 164</a>
          </p>
        </div>
      </section>
    </div>
  );
}
