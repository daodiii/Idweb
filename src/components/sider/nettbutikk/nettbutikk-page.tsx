import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { FAQS, RELATED } from "@/components/tjenester/nettbutikk-content";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { ReadMore } from "@/components/tjenester/read-more";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { UiChecklist, UiNewProduct, UiOrders, UiProductPage, UiShipping, UiStock } from "@/components/tjenester/shop-ui";
import "@/styles/sider/nettbutikk.css";

const PAINT = "/images/hero/tegnet/fjord-morgen";

/**
 * «Nettbutikk», calm: the same recipe as the nettside page. One rounded painted panel (the morning fjord), a narrow intro, five
 * cards that each show one screen of the shop, what we set up before opening beside the night fjord, where the shop connects to
 * the other services, and the questions.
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

        <section className="nk-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Nettbutikk" />
          </div>
          <div className="nk-panel">
            <picture>
              <source media="(max-width:600px)" srcSet={`${PAINT}-mobil.avif`} type="image/avif" />
              <source media="(max-width:600px)" srcSet={`${PAINT}-mobil.webp`} type="image/webp" />
              <source srcSet={`${PAINT}-1280.avif 1280w, ${PAINT}-1920.avif 1920w, ${PAINT}-2560.avif 2560w`} sizes="100vw" type="image/avif" />
              <img
                src={`${PAINT}-1920.webp`}
                srcSet={`${PAINT}-1280.webp 1280w, ${PAINT}-1920.webp 1920w, ${PAINT}-2560.webp 2560w`}
                sizes="100vw"
                alt=""
                fetchPriority="high"
              />
            </picture>
            <div className="nk-panel-text">
              <h1 id="sp-h1">Fra hylla til nettbutikken.</h1>
              <p>Skreddersydd på samme måte som nettsidene våre. Varene legger dere inn selv.</p>
              <BookButton />
            </div>
          </div>
        </section>

        <section className="nk-intro" aria-labelledby="nk-intro-h">
          <div className="wrap">
            <div className="nk-intro-in">
              <h2 id="nk-intro-h">Vi lager butikken, dere driver den.</h2>
              <p>
                Vi lager nettbutikken for bedriften deres, skreddersydd på samme måte som nettsidene våre. Når dere har noe nytt å selge, legger dere det inn selv, og det ligger i butikken med en
                gang. Dere trenger ikke kunne noe om kode.
              </p>
            </div>
          </div>
        </section>

        <section className="nk-cards" aria-label="Det dere får">
          <div className="wrap nk-grid">
            <article className="nk-card nk-white nk-c1">
              <h3>Ingen ferdig mal</h3>
              <p>Vi lager hver nettbutikk selv, slik vi lager nettsidene, så den ser ut og virker slik dere trenger.</p>
              <div className="nk-art" aria-hidden="true">
                <UiProductPage />
              </div>
            </article>

            <article className="nk-card nk-blue nk-c2">
              <h3>Betaling og frakt på plass</h3>
              <p>Dere velger fraktvalgene, vi setter opp betalingen. Kunden ser fraktprisen før betaling.</p>
              <div className="nk-art" aria-hidden="true">
                <UiShipping />
              </div>
            </article>

            <article className="nk-card nk-navy nk-c3">
              <h3>Dere legger inn varene selv</h3>
              <p>Nye varer, priser og antall på lager. Det ligger i butikken med en gang.</p>
              <div className="nk-art" aria-hidden="true">
                <UiNewProduct />
              </div>
            </article>

            <article className="nk-card nk-sweep nk-c4">
              <div className="nk-c4-text">
                <h3>Utsolgte varer blir merket med en gang</h3>
                <p>Butikken viser hvor mange som er igjen av hver, og merker varen som utsolgt når den siste er solgt.</p>
              </div>
              <div className="nk-art" aria-hidden="true">
                <UiStock />
              </div>
            </article>

            <article className="nk-card nk-white nk-c5">
              <h3>Ordrene på ett sted</h3>
              <p>Dere ser ordrene når de kommer inn, og hva som skal pakkes og sendes.</p>
              <div className="nk-art" aria-hidden="true">
                <UiOrders />
              </div>
            </article>
          </div>
        </section>

        <section className="nk-setup" aria-labelledby="nk-setup-h">
          <div className="wrap nk-setup-grid">
            <div>
              <h2 id="nk-setup-h">Vi setter opp alt før dere åpner.</h2>
              <p>Dere velger fraktvalgene, vi setter opp betalingen, og vi tester et helt kjøp fra handlekurv til bekreftelse på e-post.</p>
              <div className="nk-check" aria-hidden="true">
                <UiChecklist />
              </div>
              <BookButton>Få et tilbud</BookButton>
            </div>
            <div className="nk-setup-pic">
              <picture>
                <source srcSet="/images/hero/tegnet/fjord-natt-1280.avif" type="image/avif" />
                <img src="/images/hero/tegnet/fjord-natt-1280.webp" alt="" loading="lazy" />
              </picture>
            </div>
          </div>
        </section>

        <section className="nk-rel" aria-label="Det som hører til">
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

        <section className="nk-faq" aria-labelledby="nk-faq-h">
          <div className="wrap">
            <h2 id="nk-faq-h">Spørsmål og svar</h2>
            <FaqList faq={FAQS} />
          </div>
        </section>

        <ReadMore side="nettbutikk" />

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
