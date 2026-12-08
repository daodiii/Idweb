import type { CSSProperties } from "react";
import { ReadMore } from "@/components/tjenester/read-more";
import { RevealOnView } from "@/components/tjenester/reveal-on-view";
import { Marker } from "@/components/home/marker";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { CHANNELS, FAQS, MONTH, PROMISES, STEPS } from "@/components/tjenester/annonsering-content";
import { PhoneFeed, ReportCard, SearchAd, StepForm, StepInbox, StepLanding, StepSearch } from "@/components/tjenester/annonsering-parts";
import { BookButton, Crumbs, SecHead, ServiceShell } from "@/components/tjenester/service-parts";

/**
 * «Annonsering» (Google search ads, Facebook and Instagram) in the calm system, built like the Drift page: the hero shows the search ad
 * and the inquiry it brings, then a numbered path with a small screen per step, the two ads in their own cards (Google beside Meta),
 * how a month goes beside an example report, who owns the account, and the FAQ. The business in the pictures is made up. No results are
 * shown until there are real client numbers to show.
 */
export function AnnonseringPage() {
  const meta = SERVICE_PAGES.annonsering;
  return (
    <ServiceShell>
      <ServiceJsonLd name={meta.name} description={meta.description} slug="annonsering" />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Tjenester", href: "/tjenester" },
          { name: meta.name, href: "/tjenester/annonsering" },
        ]}
      />
      <section className="sp-hero" aria-labelledby="sp-h1">
        <div className="wrap sop-hero">
          <div>
            <Crumbs current="Annonsering" />
            <h1 id="sp-h1">
              Annonsering som gir <Marker>henvendelser</Marker>.
            </h1>
            <p className="sp-lede">
              Vi setter opp og følger opp annonsene deres på Google, Facebook og Instagram, og lager en egen side for annonsen. Dere ser hvilke annonser som gir henvendelser, og får en rapport hver måned.
            </p>
            <ul className="sop-promises">
              {PROMISES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="sp-acts">
              <BookButton />
            </div>
          </div>
          <div className="anp-field">
            <span className="sp-tag anp-ex">Eksempel</span>
            <div className="anp-hero-art">
              <SearchAd />
              <div className="anp-toast" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 4h12v8H2zM2 4.5l6 4.5 6-4.5" />
                </svg>
                <span>
                  <b>Ny henvendelse</b>
                  <small>Kari Nilsen · fra Google-annonsen</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="an-vei">
        <div className="wrap">
          <SecHead id="an-vei" title={<>Fra annonse til <Marker>henvendelse</Marker>.</>} lede="Vi følger hele veien, fra annonsen vises til kunden sender skjemaet." />
          <RevealOnView className="sps-track anp-path">
            <svg className="sps-line" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M2 13C90 6 170 18 300 11S470 4 600 12s250 8 380 2 190 4 218-2" />
            </svg>
            <ol className="sps-list">
              {STEPS.map(([h, p], i) => (
                <li key={h} style={{ "--i": i } as CSSProperties}>
                  <span className="sps-node">{i + 1}</span>
                  <div className="anp-card sps-art">{[<StepSearch key="s" />, <StepLanding key="l" />, <StepForm key="f" />, <StepInbox key="i" />][i]}</div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </RevealOnView>
        </div>
      </section>

      <section className="sp-sec sp-line" aria-labelledby="an-kanal">
        <div className="wrap">
          <SecHead id="an-kanal" title={<>Google eller <Marker>Facebook</Marker>?</>} lede="Ofte begge, fordi de gjør hver sin jobb." />
          <div className="anp-two">
            {CHANNELS.map(([name, when, p], i) => (
              <figure key={name}>
                <div className="anp-two-art">{i === 0 ? <SearchAd /> : <PhoneFeed />}</div>
                <figcaption>
                  <span className="anp-ch">{name}</span>
                  <b>{when}</b>
                  <p>{p}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-sec anp-month" aria-labelledby="an-maned">
        <div className="wrap sp-split anp-month-split">
          <div>
            <SecHead id="an-maned" title={<>Slik går en <Marker>måned</Marker>.</>} lede="Først oppsett, så blir annonsene bedre for hver måned. Hver måned får dere en kort rapport på vanlig norsk." />
            <ul className="sp-list">
              {MONTH.map(([h, p]) => (
                <li key={h}>
                  <b>{h}</b>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="anp-report-wrap">
            <ReportCard />
          </div>
        </div>
      </section>

      <section className="tbp-fact" aria-label="Annonsekontoen">
        <div className="wrap">
          <p>
            Annonsekontoen er <Marker>deres</Marker>.
          </p>
          <span>Budsjettet betaler dere rett til Google og Meta. Vi tar betalt for arbeidet, og dere får pris før vi starter.</span>
        </div>
      </section>

      <section className="sp-sec sp-line" aria-labelledby="an-faq">
        <div className="wrap sp-split">
          <SecHead id="an-faq" title={<>Spørsmål og <Marker>svar</Marker></>} lede="Finner du ikke svaret? Send oss en melding." />
          <FaqList faq={FAQS} />
        </div>
      </section>

      <ReadMore side="annonsering" />

      <QuoteSection />
    </ServiceShell>
  );
}
