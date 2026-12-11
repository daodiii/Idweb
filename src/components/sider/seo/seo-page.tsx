import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { AnnotatedHit } from "@/components/tjenester/annotated-hit";
import { LayerTabs } from "@/components/tjenester/layer-tabs";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { ReadMore } from "@/components/tjenester/read-more";
import { FAQS, PROMISES, REVIEW_RULES } from "@/components/tjenester/seo-content";
import { ReviewMail, ReviewPage } from "@/components/tjenester/seo-parts";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import "@/styles/sider/seo.css";

/**
 * «SEO og AI-synlighet»: being found starts with Google understanding the business. The hero is a green field with the same
 * business shown three ways (as the customer sees it, as Google gets it, as the code we write). Then the code beside the search
 * result on light blue, the review e-mail on yellow, the review rules as a ruled list, one plain statement that nobody can promise
 * first place, and questions. Titles are one quiet sentence: a softer label running into the claim. No made-up results.
 */
export function SeoPage() {
  const meta = SERVICE_PAGES.seo;
  return (
    <ServiceShell>
      <div className="pg-seo">
        <ServiceJsonLd name={meta.name} description={meta.description} slug="seo" />
        <BreadcrumbJsonLd
          items={[
            { name: "Hjem", href: "/" },
            { name: "Tjenester", href: "/tjenester" },
            { name: meta.name, href: "/tjenester/seo" },
          ]}
        />

        <section className="sx-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="SEO og AI-synlighet" />
            <div className="sx-hero-head">
              <h1 id="sp-h1">
                <span className="sx-label">SEO og AI-synlighet.</span> Bli funnet når kundene søker.
              </h1>
              <div className="sx-hero-side">
                <p>Vi skriver nettsiden slik at Google og AI-søk forstår hva dere gjør, hvor dere er og når dere har åpent. Og vi hjelper dere å få omtaler fra ekte kunder.</p>
                <BookButton />
              </div>
            </div>
            <div className="sx-stage">
              <LayerTabs />
            </div>
            <ul className="sx-promises">
              {PROMISES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sx-read" aria-labelledby="sx-leser">
          <div className="wrap">
            <div className="sx-head">
              <h2 id="sx-leser">
                <span className="sx-label">Det Google leser.</span> Hva slags bedrift dere er.
              </h2>
              <p>En tannlege, en rørlegger og et bakeri trenger ikke det samme. Sidene vi lager får strukturerte data som passer bedriften: type, adresse, åpningstider og mer.</p>
            </div>
            <AnnotatedHit />
          </div>
        </section>

        <section className="sx-reviews" aria-labelledby="sx-omtale">
          <div className="wrap sx-reviews-grid">
            <div className="sx-reviews-text">
              <h2 id="sx-omtale">
                <span className="sx-label">Omtaler.</span> Flere av dem, fra ekte kunder.
              </h2>
              <p>Med kundeportalen fra oss får kunden en e-post når jobben er merket ferdig, med en lenke rett til Googles side for å skrive en omtale.</p>
            </div>
            <div className="sx-pair">
              <ReviewMail />
              <ReviewPage />
            </div>
          </div>
        </section>

        <section className="sx-rules" aria-labelledby="sx-regler">
          <div className="wrap sx-rules-grid">
            <div>
              <h2 id="sx-regler">Slik passer vi på kundene deres.</h2>
              <p>Dere velger hvor mange dager det går. Vi passer på resten.</p>
            </div>
            <dl className="sx-rule-list">
              {REVIEW_RULES.map(([h, p]) => (
                <div key={h}>
                  <dt>{h}</dt>
                  <dd>{p}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="sx-fact" aria-label="Ærlig om synlighet">
          <div className="wrap sx-fact-band">
            <p className="sx-fact-big">Ingen kan love plass én på Google.</p>
            <p>Vi gjør det lett for Google og AI-søk å forstå bedriften deres, og lett for fornøyde kunder å si det høyt. Google bruker tid på å lese en side og stole på den, så regn med uker, ikke dager.</p>
          </div>
        </section>

        <section className="sx-faq" aria-labelledby="sx-faq-h">
          <div className="wrap sx-faq-grid">
            <div>
              <h2 id="sx-faq-h">Spørsmål og svar</h2>
              <p>Finner du ikke svaret? Send oss en melding.</p>
            </div>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="seo" />

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
