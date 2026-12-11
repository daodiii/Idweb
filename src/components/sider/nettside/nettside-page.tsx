import Image from "next/image";
import Link from "next/link";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BookButton, ClientFigure, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { ReadMore } from "@/components/tjenester/read-more";
import { DRAW, FAQS, GOOGLE, STEPS } from "@/components/tjenester/nettside-content";
import { RestyleSwitcher } from "@/components/sider/nettside/restyle-switcher";
import { LayerCode, LayerSite, LayerSnippet, OfferPaper, TradeProvider } from "@/components/sider/nettside/trade-state";
import { bricolage, figtree, youngSerif } from "@/lib/home/fonts";
import "@/styles/sider/mini-site.css";
import "@/styles/sider/nettside.css";

const SEEN = [
  ["Det kundene ser", "Forsiden, bildene og knappene, slik de ser ut på mobil og PC."],
  ["Det Google får", "Teksten, tittelen og beskrivelsen med en gang, uten å måtte kjøre kode først."],
  ["Koden vi skriver", "Hver side lages ferdig på serveren i Next.js, med kart til Google fra koden."],
] as const;

/**
 * «Skreddersydd nettside»: no templates. The hero is one example homepage that re-dresses itself for four made-up businesses;
 * the real client sites follow on their own colours; the offer sheet is the printed proof of a fixed price; the same site is then
 * shown three ways (what customers see, what Google gets, the code); the drawing; questions.
 */
export function NettsidePage() {
  const meta = SERVICE_PAGES.nettside;
  return (
    <ServiceShell>
      <div className={`pg-nettside ${bricolage.variable} ${figtree.variable} ${youngSerif.variable}`}>
        <TradeProvider>
        <ServiceJsonLd name={meta.name} description={meta.description} slug="nettside" />
        <BreadcrumbJsonLd
          items={[
            { name: "Hjem", href: "/" },
            { name: "Tjenester", href: "/tjenester" },
            { name: meta.name, href: "/tjenester/nettside" },
          ]}
        />

        <section className="nx-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Skreddersydd nettside" />
            <div className="nx-hero-head">
              <h1 id="sp-h1">Nettsider laget for akkurat dere.</h1>
              <div className="nx-hero-side">
                <p>Vi lager moderne nettsider fra bunnen av, uten maler. Velg en bransje og se den samme siden bli en helt annen.</p>
                <BookButton />
              </div>
            </div>
            <RestyleSwitcher />
          </div>
        </section>

        <section className="nx-real" aria-labelledby="nx-real-h">
          <div className="wrap nx-real-head">
            <h2 id="nx-real-h">Fire kunder, fire helt ulike sider.</h2>
            <p>Hver bedrift får egen skrift, egne farger og en oppbygging som passer det den selger. Dette er ekte sider vi har laget.</p>
          </div>
          <div className="nx-real-track" tabIndex={0} role="group" aria-label="Fire kundesider, bla sideveis">
            <ClientFigure id="iqra" />
            <ClientFigure id="kong" />
            <ClientFigure id="mk" />
            <ClientFigure id="ringebu" />
          </div>
        </section>

        <section className="nx-offer" aria-labelledby="nx-offer-h">
          <div className="wrap nx-offer-grid">
            <div className="nx-offer-text">
              <h2 id="nx-offer-h">Fast pris før vi starter.</h2>
              <p className="nx-offer-lede">Dere får et tilbud med hver side og hva som står på den. Vi starter ikke før dere har sagt ja. Tilbudsarket følger bransjen du valgte øverst.</p>
              <ol className="nx-steps">
                {STEPS.map((s) => (
                  <li key={s.title}>
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="nx-paper-field" aria-hidden="true">
              <OfferPaper />
            </div>
          </div>
        </section>

        <section className="nx-layers" aria-labelledby="nx-layers-h">
          <div className="wrap">
            <div className="nx-layers-head">
              <h2 id="nx-layers-h">Bygd i Next.js, så Google får hele siden.</h2>
              <p>Den samme siden, sett tre veier. Next.js alene får dere ikke øverst på Google. Det gir et godt utgangspunkt, og så handler resten om innholdet og omtalene dere har.</p>
            </div>
            <div className="nx-three">
              <figure>
                <div className="nx-three-pic nx-three-site" aria-hidden="true">
                  <LayerSite />
                </div>
                <figcaption>
                  <b>{SEEN[0][0]}</b>
                  {SEEN[0][1]}
                </figcaption>
              </figure>
              <figure>
                <div className="nx-three-pic nx-three-google" aria-hidden="true">
                  <LayerSnippet />
                </div>
                <figcaption>
                  <b>{SEEN[1][0]}</b>
                  {SEEN[1][1]}
                </figcaption>
              </figure>
              <figure>
                <div className="nx-three-pic nx-three-code" aria-hidden="true">
                  <LayerCode />
                </div>
                <figcaption>
                  <b>{SEEN[2][0]}</b>
                  {SEEN[2][1]}
                </figcaption>
              </figure>
            </div>
            <ul className="nx-google">
              {GOOGLE.map(([a, b]) => (
                <li key={a}>
                  <b>{a}</b>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link className="nx-more" href="/tjenester/seo">
              Les om SEO og AI-synlighet
            </Link>
          </div>
        </section>

        <section className="nx-draw" aria-labelledby="nx-draw-h">
          <div className="nx-draw-pic">
            <Image src="/images/arbeid/kongsvinger-festning.webp" alt="Kongsvinger festning og byen under, tegnet i koden for Kongsvinger Tannhelse" fill sizes="100vw" />
          </div>
          <div className="wrap nx-draw-text">
            <div>
              <h2 id="nx-draw-h">Vi kan også tegne.</h2>
              <p>Finnes det ikke et bilde som passer, tegner vi det selv, i koden, og får det til å bevege seg.</p>
            </div>
            <ul>
              {DRAW.map(([a, b]) => (
                <li key={a}>
                  <b>{a}</b>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="nx-faq" aria-labelledby="sp-faq">
          <div className="wrap nx-faq-grid">
            <div>
              <h2 id="sp-faq">Spørsmål og svar</h2>
              <p>Finner du ikke svaret? Send oss en melding.</p>
            </div>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="nettside" />

        <QuoteSection />
        </TradeProvider>
      </div>
    </ServiceShell>
  );
}
