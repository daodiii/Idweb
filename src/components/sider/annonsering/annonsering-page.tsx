import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { CHANNELS, FAQS, MONTH, PROMISES, STEPS } from "@/components/tjenester/annonsering-content";
import { PhoneFeed, ReportCard, SearchAd, StepForm, StepInbox, StepLanding, StepSearch } from "@/components/tjenester/annonsering-parts";
import { ReadMore } from "@/components/tjenester/read-more";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { SearchStage } from "@/components/sider/annonsering/search-stage";
import "@/styles/sider/annonsering.css";

const STEP_ART = [<StepSearch key="s" />, <StepLanding key="l" />, <StepForm key="f" />, <StepInbox key="i" />];

/**
 * «Annonsering»: an ad is the moment someone searches for exactly what you do. The hero is a burgundy search stage: a real field,
 * the sponsored result that builds under it and the inquiry that follows. Then the road from ad to inquiry as four alternating
 * rows, the two channels side by side, a month beside the example report, the account statement and questions. The business in
 * the pictures is made up; no results are shown until there are real client numbers.
 */
export function AnnonseringPage() {
  const meta = SERVICE_PAGES.annonsering;
  return (
    <ServiceShell>
      <div className="pg-annonsering">
        <ServiceJsonLd name={meta.name} description={meta.description} slug="annonsering" />
        <BreadcrumbJsonLd
          items={[
            { name: "Hjem", href: "/" },
            { name: "Tjenester", href: "/tjenester" },
            { name: meta.name, href: "/tjenester/annonsering" },
          ]}
        />

        <section className="anx-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Annonsering" />
            <div className="anx-hero-head">
              <h1 id="sp-h1">Annonsering som gir henvendelser.</h1>
              <div className="anx-hero-side">
                <p>
                  Vi setter opp og følger opp annonsene deres på Google, Facebook og Instagram, og lager en egen side for annonsen. Dere ser hvilke annonser som gir henvendelser, og får en
                  rapport hver måned.
                </p>
                <BookButton />
              </div>
            </div>
            <SearchStage />
            <ul className="anx-promises">
              {PROMISES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="anx-road" aria-labelledby="anx-vei">
          <div className="wrap">
            <div className="anx-road-head">
              <h2 id="anx-vei">Fra annonse til henvendelse.</h2>
              <p>Vi følger hele veien, fra annonsen vises til kunden sender skjemaet.</p>
            </div>
            <ol className="anx-steps">
              {STEPS.map(([h, p], i) => (
                <li key={h}>
                  <div className="anx-step-text">
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                  <div className="anx-step-art" aria-hidden="true" data-ui>
                    {STEP_ART[i]}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="anx-ch" aria-labelledby="anx-kanal">
          <div className="wrap">
            <h2 id="anx-kanal">Google eller Facebook? Ofte begge.</h2>
            <div className="anx-ch-two">
              {CHANNELS.map(([name, when, p], i) => (
                <figure key={name} className={i === 0 ? "anx-ch-g" : "anx-ch-m"}>
                  <div className="anx-ch-art" aria-hidden="true" data-ui>
                    {i === 0 ? <SearchAd /> : <PhoneFeed />}
                  </div>
                  <figcaption>
                    <b>{name}</b>
                    <span className="anx-ch-when">{when}</span>
                    <p>{p}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="anx-month" aria-labelledby="anx-maned">
          <div className="wrap anx-month-grid">
            <div>
              <h2 id="anx-maned">Slik går en måned.</h2>
              <p className="anx-month-lede">Først oppsett, så blir annonsene bedre for hver måned. Hver måned får dere en kort rapport på vanlig norsk.</p>
              <dl className="anx-month-list">
                {MONTH.map(([h, p]) => (
                  <div key={h}>
                    <dt>{h}</dt>
                    <dd>{p}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="anx-report" aria-hidden="true" data-ui>
              <ReportCard />
            </div>
          </div>
        </section>

        <section className="anx-own" aria-label="Annonsekontoen">
          <div className="wrap anx-own-band">
            <p className="anx-own-big">Annonsekontoen er deres.</p>
            <p>Budsjettet betaler dere rett til Google og Meta. Vi tar betalt for arbeidet, og dere får pris før vi starter.</p>
          </div>
        </section>

        <section className="anx-faq" aria-labelledby="anx-faq-h">
          <div className="wrap anx-faq-grid">
            <div>
              <h2 id="anx-faq-h">Spørsmål og svar</h2>
              <p>Finner du ikke svaret? Send oss en melding.</p>
            </div>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="annonsering" />

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
