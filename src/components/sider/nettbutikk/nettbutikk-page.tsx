import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { DashboardAnnotated } from "@/components/tjenester/dashboard-annotated";
import { FAQS, PROMISES, RELATED } from "@/components/tjenester/nettbutikk-content";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { ReadMore } from "@/components/tjenester/read-more";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { UiChecklist, UiShipping, UiStock } from "@/components/tjenester/shop-ui";
import { ShopJourney } from "@/components/sider/nettbutikk/shop-journey";
import "@/styles/sider/nettbutikk.css";

/**
 * «Nettbutikk»: a shop is the road from product to parcel. Under a type-only hero the road is pinned: one shop screen walks from
 * the product page through the basket and payment to a printed receipt, carrying the product the visitor picked. Then the admin on
 * a navy band, what we set up before opening, the sold-out promise on yellow, and where the shop connects to the other services.
 */
export function NettbutikkPage() {
  const meta = SERVICE_PAGES.nettbutikk;
  return (
    <ServiceShell>
      <div className="pg-nettbutikk">
        <ServiceJsonLd name={meta.name} description={meta.description} slug="nettbutikk" />
        <BreadcrumbJsonLd
          items={[
            { name: "Hjem", href: "/" },
            { name: "Tjenester", href: "/tjenester" },
            { name: meta.name, href: "/tjenester/nettbutikk" },
          ]}
        />

        <section className="nb-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Nettbutikk" />
            <h1 id="sp-h1">Fra hylla til nettbutikken.</h1>
            <div className="nb-hero-foot">
              <p>
                Vi lager nettbutikken for bedriften deres, skreddersydd på samme måte som nettsidene våre. Når dere har noe nytt å selge, legger dere det inn selv, og det ligger i butikken med en
                gang.
              </p>
              <div>
                <ul className="nb-promises">
                  {PROMISES.map((p) => (
                    <li key={p}>
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
                <BookButton />
              </div>
            </div>
          </div>
        </section>

        <section className="nb-road" aria-labelledby="nb-kunden">
          <div className="wrap nb-road-head">
            <h2 id="nb-kunden">Slik handler kunden.</h2>
            <p>På mobilen eller PC, uten å måtte lage bruker først. Scroll, så går ordren hele veien.</p>
          </div>
          <ShopJourney />
        </section>

        <section className="nb-admin" aria-labelledby="nb-panel">
          <div className="wrap">
            <div className="nb-admin-head">
              <h2 id="nb-panel">Dere driver butikken fra ett sted.</h2>
              <p>Dere trenger ikke kunne noe om kode. Velg et av de fire stedene for å se hva det er til.</p>
            </div>
            <DashboardAnnotated />
          </div>
        </section>

        <section className="nb-setup" aria-labelledby="nb-vi">
          <div className="wrap nb-setup-grid">
            <div className="nb-setup-text">
              <h2 id="nb-vi">Vi setter opp alt før dere åpner.</h2>
              <p>Dere velger fraktvalgene, vi setter opp betalingen, og vi tester et helt kjøp fra handlekurv til bekreftelse på e-post.</p>
            </div>
            <div className="nb-setup-field" aria-hidden="true">
              <UiShipping />
              <UiChecklist />
            </div>
          </div>
        </section>

        <section className="nb-sold" aria-label="Utsolgt">
          <div className="wrap">
            <div className="nb-sold-grid">
              <div>
                <p className="nb-sold-big">Utsolgte varer blir merket med en gang.</p>
                <p>Butikken viser hvor mange som er igjen av hver, og merker varen som utsolgt når den siste er solgt.</p>
              </div>
              <div aria-hidden="true">
                <UiStock />
              </div>
            </div>
          </div>
        </section>

        <section className="nbx-rel" aria-label="Det som hører til">
          <div className="wrap">
            <ul>
              {RELATED.map(([h, p, href, link]) => (
                <li key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                  <Link href={href}>
                    {link} <Arrow size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="nb-faq" aria-labelledby="nb-faq">
          <div className="wrap nb-faq-grid">
            <div>
              <h2 id="nb-faq">Spørsmål og svar</h2>
              <p>Finner du ikke svaret? Send oss en melding.</p>
            </div>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="nettbutikk" />

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
