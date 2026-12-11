import type { Metadata } from "next";
import { QuoteSection } from "@/components/home/quote-section";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { HEAD, SECTION } from "@/components/tjenester/oversikt-content";
import { BookButton, ServiceShell } from "@/components/tjenester/service-parts";
import { ServicesIndex } from "@/components/sider/tjenester/services-index";
import { SEO } from "@/lib/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { bricolage, figtree, youngSerif } from "@/lib/home/fonts";
import "@/styles/sider/tjenester.css";
import "@/styles/sider/mini-site.css";

export const metadata: Metadata = pageMetadata({ title: SEO.services.title, description: SEO.services.description, path: "/tjenester" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Tjenester", href: "/tjenester" },
];

/**
 * The eight services as one toolbox: a very large headline, then the services index (the names set large, each service's own
 * working interface on its own field beside them, and the need picker that lights the ones you tick), the promise set as one
 * statement on a yellow field, and the homepage's quote request.
 */
export default function TjenesterPage() {
  return (
    <ServiceShell>
      <div className={`pg-tjenester ${bricolage.variable} ${figtree.variable} ${youngSerif.variable}`}>
        <BreadcrumbJsonLd items={CRUMBS} />
        <section className="tx-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <nav className="tx-crumbs" aria-label="Brødsmuler">
              <ol>
                <li aria-current="page">Tjenester</li>
              </ol>
            </nav>
            <h1 id="sp-h1">
              Alt bedriften trenger <span>på nett.</span>
            </h1>
            <div className="tx-hero-foot">
              <p>Fra én leverandør. {HEAD.lede}</p>
              <BookButton>Få et uforpliktende tilbud</BookButton>
            </div>
          </div>
        </section>

        <section className="tx-sec" aria-labelledby="ov-h">
          <div className="wrap">
            <div className="tx-sh">
              <h2 id="ov-h">{SECTION.title}</h2>
              <p>Ta det dere trenger nå, og legg til resten senere. Alt bygges av de samme folkene, så delene henger sammen.</p>
            </div>
            <ServicesIndex />
          </div>
        </section>

        <section className="tx-promise" aria-label="Slik jobber vi">
          <div className="wrap">
            <p className="tx-promise-big">{SECTION.lede}</p>
            <ul className="tx-phases">
              <li>
                <b>Nettsiden</b>
                <span>Skreddersydd fra bunnen og rask på mobil.</span>
              </li>
              <li>
                <b>Systemene bak</b>
                <span>Timebestilling, butikk, chat og portal, bygget inn i siden.</span>
              </li>
              <li>
                <b>Driften etterpå</b>
                <span>Vi holder siden oppe, oppdatert og trygg.</span>
              </li>
            </ul>
          </div>
        </section>

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
