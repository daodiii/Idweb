import Image from "next/image";
import Link from "next/link";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import {
  BookButton,
  Crumbs,
  ServiceShell,
} from "@/components/tjenester/service-parts";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { ReadMore } from "@/components/tjenester/read-more";
import { FAQS, STEPS } from "@/components/tjenester/nettside-content";
import {
  LayerCode,
  LayerSnippet,
  OfferPaper,
} from "@/components/sider/nettside/trade-state";
import "@/styles/sider/nettside.css";

const WORK = [
  {
    src: "/images/arbeid/kongsvinger-hero-hd.webp",
    alt: "Forsiden til Kongsvinger Tannhelse",
  },
  {
    src: "/images/arbeid/mk-auto-desktop-hd.webp",
    alt: "Forsiden til MK Auto",
  },
  { src: "/images/arbeid/iqra-mobil-1-v2.webp", alt: "Iqra Senter på mobil" },
  {
    src: "/images/arbeid/ringebu-desktop-hd.webp",
    alt: "Forsiden til Ringebu Tannlegesenter",
  },
] as const;

/**
 * «Skreddersydd nettside», calm version: a painted fjord panel with the headline, a narrow intro, five cards that each hold one
 * idea and one small piece of interface, the four steps beside a painting, the real client sites as a picture grid, questions.
 * The example business in the cards (Fjellbakst) is made up and labelled as an example.
 */
export function NettsidePage() {
  const meta = SERVICE_PAGES.nettside;
  return (
    <ServiceShell>
      <div className="pg-nettside">
        <ServiceJsonLd
          name={meta.name}
          description={meta.description}
          slug="nettside"
        />
        <BreadcrumbJsonLd
          items={[
            { name: "Hjem", href: "/" },
            { name: "Tjenester", href: "/tjenester" },
            { name: meta.name, href: "/tjenester/nettside" },
          ]}
        />

        <section className="nc-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Skreddersydd nettside" />
          </div>
          <div className="nc-panel">
            <picture>
              <source
                media="(max-width: 600px)"
                srcSet="/images/hero/tegnet/fjord-natt-mobil.avif"
                type="image/avif"
              />
              <source
                media="(max-width: 600px)"
                srcSet="/images/hero/tegnet/fjord-natt-mobil.webp"
                type="image/webp"
              />
              <source
                srcSet="/images/hero/tegnet/fjord-natt-1280.avif 1280w, /images/hero/tegnet/fjord-natt-1920.avif 1920w, /images/hero/tegnet/fjord-natt-2560.avif 2560w"
                sizes="100vw"
                type="image/avif"
              />
              <img
                src="/images/hero/tegnet/fjord-natt-1920.webp"
                srcSet="/images/hero/tegnet/fjord-natt-1280.webp 1280w, /images/hero/tegnet/fjord-natt-1920.webp 1920w, /images/hero/tegnet/fjord-natt-2560.webp 2560w"
                sizes="100vw"
                alt=""
                fetchPriority="high"
              />
            </picture>
            <div className="nc-panel-text">
              <h1 id="sp-h1">Nettsider laget for akkurat dere.</h1>
              <p>Vi lager moderne nettsider fra bunnen av, uten maler.</p>
              <BookButton />
            </div>
          </div>
        </section>

        <section className="nc-intro" aria-labelledby="nc-intro-h">
          <div className="wrap">
            <div className="nc-intro-in">
              <h2 id="nc-intro-h">
                Vi starter med bedriften, ikke med en mal.
              </h2>
              <p>
                Vi går gjennom bedriften, kundene og hva siden skal få folk til
                å gjøre. Så får dere et tilbud med fast pris, ser tegningene før
                vi bygger, og eier alt når siden er ute.
              </p>
            </div>
          </div>
        </section>

        <section className="nc-cards" aria-label="Det dere får">
          <div className="wrap nc-grid">
            <article className="nc-card nc-white nc-c1">
              <h3>Ingen maler</h3>
              <p>
                Hver bedrift får egen skrift, egne farger og en oppbygging som
                passer det den selger.
              </p>
              <div className="nc-art nc-phone" aria-hidden="true">
                <Image
                  src="/images/arbeid/kongsvinger-mobil-v2.webp"
                  alt=""
                  fill
                  sizes="240px"
                />
              </div>
            </article>

            <article className="nc-card nc-blue nc-c2">
              <h3>Fast pris før vi starter</h3>
              <p>
                Dere får et tilbud med hver side og hva som står på den. Vi
                starter ikke før dere har sagt ja.
              </p>
              <div className="nc-art nc-paper" aria-hidden="true">
                <OfferPaper />
              </div>
            </article>

            <article className="nc-card nc-navy nc-c3">
              <h3>Koden vi skriver</h3>
              <p>
                Hver side lages ferdig på serveren i Next.js, med kart til
                Google fra koden.
              </p>
              <div className="nc-art nc-codewin" aria-hidden="true">
                <div className="nc-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <LayerCode />
              </div>
            </article>

            <article className="nc-card nc-sweep nc-c4">
              <div className="nc-c4-text">
                <h3>Google får hele siden</h3>
                <p>
                  Teksten, tittelen og beskrivelsen er der med en gang, uten at
                  Google må kjøre kode først. Det gir et godt utgangspunkt,
                  resten handler om innholdet og omtalene dere har.{" "}
                  <Link href="/tjenester/seo">Les om SEO og AI-synlighet</Link>
                </p>
              </div>
              <div className="nc-art nc-search" aria-hidden="true">
                <div className="nc-q">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <circle cx="8.5" cy="8.5" r="5.5" />
                    <path d="m13 13 4 4" />
                  </svg>
                  bakeri oslo
                </div>
                <LayerSnippet />
              </div>
            </article>

            <article className="nc-card nc-white nc-c5">
              <h3>Vi kan også tegne</h3>
              <p>
                Finnes det ikke et bilde som passer, tegner vi det selv, i
                koden, og får det til å bevege seg.
              </p>
              <div className="nc-art nc-drawing">
                <Image
                  src="/images/arbeid/kongsvinger-festning.webp"
                  alt="Kongsvinger festning, tegnet i koden for Kongsvinger Tannhelse"
                  fill
                  sizes="(max-width: 900px) 92vw, 36vw"
                />
              </div>
            </article>
          </div>
        </section>

        <section className="nc-steps" aria-labelledby="nc-steps-h">
          <div className="wrap nc-steps-grid">
            <div>
              <h2 id="nc-steps-h">Fra samtale til lansering.</h2>
              <ol>
                {STEPS.map((s, i) => (
                  <li key={s.title}>
                    <span className="nc-n">{i + 1}</span>
                    <span>
                      <b>{s.title}</b>
                      {s.text}
                    </span>
                  </li>
                ))}
              </ol>
              <BookButton>Få et tilbud</BookButton>
            </div>
            <div className="nc-steps-pic" aria-hidden="true">
              <picture>
                <source
                  srcSet="/images/hero/tegnet/fjord-morgen-1280.avif"
                  type="image/avif"
                />
                <img
                  src="/images/hero/tegnet/fjord-morgen-1280.webp"
                  alt=""
                  loading="lazy"
                />
              </picture>
            </div>
          </div>
        </section>

        <section className="nc-work" aria-labelledby="nc-work-h">
          <div className="wrap nc-work-grid">
            <ul className="nc-mosaic">
              {WORK.map((w) => (
                <li key={w.src}>
                  <Image
                    src={w.src}
                    alt={w.alt}
                    fill
                    sizes="(max-width: 900px) 46vw, 24vw"
                  />
                </li>
              ))}
            </ul>
            <div className="nc-work-text">
              <h2 id="nc-work-h">Fire kunder, fire helt ulike sider.</h2>
              <p>
                Et lærings- og aktivitetssenter, to tannlegesentre og en
                bruktbilforhandler. Dette er ekte sider vi har laget.
              </p>
              <p className="nc-links">
                <Link href="/referanser/kongsvinger-tannhelse">
                  Kongsvinger Tannhelse
                </Link>
                <Link href="/referanser/mk-auto">MK Auto</Link>
                <Link href="/referanser">Alle kundene</Link>
              </p>
            </div>
          </div>
        </section>

        <section className="nc-faq" aria-labelledby="sp-faq">
          <div className="wrap">
            <h2 id="sp-faq">Spørsmål og svar</h2>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="nettside" />

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
