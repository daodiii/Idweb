import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { SEO } from "@/lib/content/seo";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Arrow } from "@/components/home/arrow";
import { SkyHero } from "@/components/sider/kontakt/sky-hero";
import { KontaktForm } from "@/components/sider/kontakt/contact-form";
import { NextSteps, WeekHours } from "@/components/sider/kontakt/oslo-live";
import "@/styles/sider/kontakt.css";

export const metadata: Metadata = pageMetadata({ title: SEO.contact.title, description: SEO.contact.description, path: "/kontakt" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Kontakt", href: "/kontakt" },
];

const PHONE = { value: "+47 411 25 458", href: "tel:+4741125458" };
const EMAIL = { value: "post@ilyassolutions.no", href: "mailto:post@ilyassolutions.no" };

const PROCESS_STEPS = [
  "Vi leser meldingen din og forbereder oss.",
  "Vi tar kontakt innen 24 timer for en uforpliktende samtale.",
  "Vi sender deg et skreddersydd tilbud med fast pris.",
  "Du bestemmer — ingen press, ingen forpliktelser.",
] as const;

/**
 * Kontakt, «A real person in Oslo, right now»: the page opens on the painted fjord in the light of the current Oslo
 * hour, with the email address set as the monument and the phone under it. The form follows on white, with the next
 * steps stamped with real times; then the ways to reach us as large rows on navy, the opening hours as a live week;
 * and the page closes on one word, a yellow band that calls. Styles: src/styles/sider/kontakt.css, under .pg-kontakt.
 */
export default function KontaktPage() {
  return (
    <div className="ka pg-kontakt">
      <BreadcrumbJsonLd items={CRUMBS} />

      <SkyHero
        title="La oss snakke ærlig om nettsiden din."
        email={EMAIL.value}
        emailHref={EMAIL.href}
        phone={PHONE.value}
        phoneHref={PHONE.href}
      />

      {/* ---------- the form, on white ---------- */}
      <section className="kt-write" id="skjema" aria-labelledby="kontakt-h">
        <div className="kt-wrap kt-write-grid">
          <div className="kt-write-intro">
            <h2 id="kontakt-h">Send oss en melding.</h2>
            <p>
              Send oss en melding, så tar vi kontakt innen 24 timer. Helt uforpliktende, ingen salgspress, bare en ærlig
              samtale om hva vi kan gjøre for deg.
            </p>
            <p>Fortell oss litt om bedriften din og hva du ønsker å oppnå. Jo mer du deler, desto bedre tilbud kan vi gi deg.</p>
            <h3 className="kt-next-h">Hva skjer videre</h3>
            <NextSteps steps={PROCESS_STEPS} />
          </div>
          <div className="kt-form-wrap">
            <KontaktForm />
            <p className="kt-note">
              Ved å sende inn skjemaet godtar du vår <Link href="/personvern">personvernerklæring</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- the ways to reach us, as display rows on navy ---------- */}
      <section className="kt-rows" aria-labelledby="direkte-h">
        <div className="kt-wrap kt-rows-head">
          <h2 id="direkte-h">Foretrekker du en telefon?</h2>
          <Link href="/referanser" className="kt-more">
            Se hva vi har levert <Arrow />
          </Link>
        </div>
        <ul className="kt-rows-list">
          <li>
            <a className="kt-wrap kt-row" href={PHONE.href}>
              <span className="kt-row-v">{PHONE.value}</span>
              <span className="kt-row-m">
                <b>Telefon</b> Hverdager 08–17
              </span>
            </a>
          </li>
          <li>
            <a className="kt-wrap kt-row" href={EMAIL.href}>
              <span className="kt-row-v kt-row-mail">{EMAIL.value}</span>
              <span className="kt-row-m">
                <b>E-post</b> Svar innen 24 timer
              </span>
            </a>
          </li>
          <li>
            <div className="kt-wrap kt-row kt-row-hours">
              <span className="kt-row-v">Mandag – fredag</span>
              <span className="kt-row-m">
                <b>Åpningstider</b> 08:00 – 17:00
              </span>
              <WeekHours />
            </div>
          </li>
          <li>
            <div className="kt-wrap kt-row">
              <span className="kt-row-v">Oslo</span>
              <span className="kt-row-m">
                <b>Vi møter dere gjerne</b>
              </span>
            </div>
          </li>
        </ul>
      </section>

      {/* ---------- the close: one word, the whole band is the call ---------- */}
      <a className="kt-call" href={PHONE.href} aria-label={`Ring oss på ${PHONE.value}`}>
        <span className="kt-wrap kt-call-top">
          <span>
            <b>{PHONE.value}</b>
            <br />
            Hverdager 08–17. Du snakker med den som bygger.
          </span>
          <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M12 36 36 12M16 12h20v20" />
          </svg>
        </span>
        <span className="kt-wrap kt-call-word">Ring oss</span>
      </a>
    </div>
  );
}
