import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { SEO } from "@/lib/content/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { QuoteSection } from "@/components/home/quote-section";
import "@/styles/a-klar-calm.css";
import { Arrow } from "@/components/home/arrow";
import { PageHead } from "@/components/klar/page-head";

export const metadata: Metadata = pageMetadata({ title: SEO.contact.title, description: SEO.contact.description, path: "/kontakt" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Kontakt", href: "/kontakt" },
];

const CONTACT_ROWS = [
  { label: "Telefon", value: "+47 984 06 164", href: "tel:+4798406164", meta: "Hverdager 08–17" },
  { label: "E-post", value: "hei@idweb.no", href: "mailto:hei@idweb.no", meta: "Svar innen 24 timer" },
] as const;

const PROCESS_STEPS = [
  "Vi leser forespørselen deres og forbereder oss.",
  "Vi tar kontakt innen 24 timer for en gratis prat.",
  "Dere får et skriftlig tilbud med fast pris.",
  "Dere bestemmer. Ingen press og ingen bindingstid.",
];

export default function KontaktPage() {
  return (
    <div className="ka kontakt-page">
      <BreadcrumbJsonLd items={CRUMBS} />

      <PageHead
        crumbs={CRUMBS}
        title="La oss snakke om nettsiden deres."
        lede="Svar på noen korte spørsmål nedenfor, eller ring oss. Vi tar kontakt innen 24 timer, og praten er gratis og uforpliktende."
      />

      {/* the same request form as the homepage, so a visitor meets one form with one set of messages */}
      <div className="ka calm">
        <QuoteSection intro={false} />
      </div>

      <section className="sec alt" aria-labelledby="direkte-h">
        <div className="wrap g-split">
          <div>
            <div className="sec-h">
              <h2 id="direkte-h">Vil dere heller ringe?</h2>
            </div>
            <dl className="kv">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label}>
                  <dt>
                    <b>{row.label}</b>
                    <span>{row.meta}</span>
                  </dt>
                  <dd><a href={row.href}>{row.value}</a></dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="label first">Hva skjer videre</h3>
            <ol className="chapters small">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <Link href="/referanser" className="more">
              Se hva vi har levert <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
