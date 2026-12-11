import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { QuoteSection } from "@/components/home/quote-section";
import { ReadMore } from "@/components/tjenester/read-more";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { ModuleChooser } from "@/components/tjenester/module-chooser";
import { FAQS, PROMISES, TRUST, WE_DO, YOU_DO } from "@/components/tjenester/kundeportal-content";
import { PortalLogin, PortalZoom } from "@/components/sider/kundeportal/zoom";
import "@/styles/sider/kundeportal.css";

/**
 * «Kundeportal», built on one idea: one login, and everything is behind it. The light-blue field opens on the sentence and the
 * login screen, and the scroll then zooms through the door: the inbox, then each module full-screen. After that the visitor builds
 * their own portal (the module chooser), sees the handover (what we set up, what you do) and what we make sure of. All copy is from
 * kundeportal-content.ts; nothing is promised that the earlier page did not promise.
 */
export function KundeportalSide() {
  const meta = SERVICE_PAGES.kundeportal;
  return (
    <ServiceShell>
      <ServiceJsonLd name={meta.name} description={meta.description} slug="kundeportal" />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Tjenester", href: "/tjenester" },
          { name: meta.name, href: "/tjenester/kundeportal" },
        ]}
      />
      <div className="pg-kp">
        <section className="kps-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Kundeportal" />
            <div className="kps-hero-grid">
              <h1 id="sp-h1">
                <span className="kps-h1-line">Alle henvendelsene</span>{" "}
                <span className="kps-h1-line">på ett sted.</span>
              </h1>
              <div className="kps-hero-side">
                <p>
                  Kundeportalen er bygd av oss. Kunder som skriver i chatten eller bestiller time på nettsiden deres, havner i samme innboks. Der ringer dere tilbake og merker jobben som ferdig.
                </p>
                <ul className="kps-promises">
                  {PROMISES.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <BookButton />
              </div>
              <div className="kps-hero-login">
                <PortalLogin />
              </div>
            </div>
          </div>
          <div className="wrap">
            <PortalZoom />
          </div>
        </section>

        <section className="kps-build" aria-labelledby="kp-moduler">
          <div className="wrap">
            <div className="kps-head">
              <h2 id="kp-moduler">Bygg deres egen portal.</h2>
              <p>Hver modul har sin egen side med tallene som betyr noe. Velg hvilke dere har, og se hvordan menyen endrer seg.</p>
            </div>
            <ModuleChooser />
          </div>
        </section>

        <section className="kps-hand" aria-labelledby="kp-oppsett">
          <div className="wrap">
            <h2 id="kp-oppsett">Vi setter det opp, dere bruker det.</h2>
            <p className="kps-hand-lede">Dere får en portal som er klar til bruk, uten å måtte sette noe opp selv.</p>
            <div className="kps-hand-cols">
              <div className="kps-we">
                <h3>Det vi gjør</h3>
                <ul>
                  {WE_DO.map(([a, b]) => (
                    <li key={a}>
                      <b>{a}</b>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="kps-you">
                <h3>Det dere gjør</h3>
                <ul>
                  {YOU_DO.map(([a, b]) => (
                    <li key={a}>
                      <b>{a}</b>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="kps-trust" aria-labelledby="kp-trygt">
          <div className="wrap">
            <h2 id="kp-trygt">Slik passer vi på kundene deres.</h2>
            <ul>
              {TRUST.map(([h, p]) => (
                <li key={h}>
                  <b>{h}</b>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kps-faq" aria-labelledby="kp-faq">
          <div className="wrap kps-faq-grid">
            <div className="kps-faq-head">
              <h2 id="kp-faq">Spørsmål om kundeportalen</h2>
              <p>
                Finner du ikke svaret? <a href="#kontakt">Send oss en melding.</a>
              </p>
            </div>
            <div className="kps-faq-list">
              {FAQS.map((f, i) => (
                <details key={f.question} open={i === 0}>
                  <summary>
                    {f.question}
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="kps-more">
          <ReadMore side="kundeportal" />
        </div>
      </div>

      <QuoteSection />
    </ServiceShell>
  );
}
