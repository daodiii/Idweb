import { ReadMore } from "@/components/tjenester/read-more";
import { Marker } from "@/components/home/marker";
import { QuoteSection } from "@/components/home/quote-section";
import { FaqList } from "@/components/klar/faq-list";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { CHANNELS, FAQS, MONTH, PROMISES, STEPS } from "@/components/tjenester/annonsering-content";
import { FeedAd, LeadRow, SearchAd } from "@/components/tjenester/annonsering-parts";
import { BookButton, Crumbs, SecHead, ServiceShell } from "@/components/tjenester/service-parts";

/**
 * «Annonsering» (Google search ads, Facebook and Instagram) in the calm system. The hero shows both ads for a made-up business,
 * then the way from ad to inquiry, Google beside Meta, how a month goes, who owns the account, and the FAQ. No results are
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
            <SearchAd />
            <FeedAd />
          </div>
        </div>
      </section>

      <section className="sp-sec" aria-labelledby="an-vei">
        <div className="wrap">
          <SecHead id="an-vei" title={<>Fra annonse til <Marker>henvendelse</Marker>.</>} lede="Vi følger hele veien, fra annonsen vises til kunden sender skjemaet." />
          <ol className="anp-steps">
            {STEPS.map(([h, p], i) => (
              <li key={h}>
                <span className="anp-n">{i + 1}</span>
                <b>{h}</b>
                <span>{p}</span>
              </li>
            ))}
          </ol>
          <div className="anp-inbox" aria-label="Eksempel på henvendelser merket med annonsen de kom fra">
            <div className="anp-ih">
              Nye henvendelser <small>Eksempel</small>
            </div>
            <LeadRow initials="KN" name="Kari Nilsen" need="Lader til elbil" from="Fra Google-annonsen" kind="g" />
            <LeadRow initials="OB" name="Ola Berg" need="Nytt sikringsskap" from="Fra Facebook-annonsen" kind="m" />
          </div>
        </div>
      </section>

      <section className="sp-sec sp-line" aria-labelledby="an-kanal">
        <div className="wrap">
          <SecHead id="an-kanal" title={<>Google eller <Marker>Facebook</Marker>?</>} lede="Ofte begge, fordi de gjør hver sin jobb." />
          <div className="anp-two">
            {CHANNELS.map(([name, when, p]) => (
              <div key={name}>
                <span className="anp-ch">{name}</span>
                <b>{when}</b>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sop-rules anp-month" aria-labelledby="an-maned">
        <div className="wrap">
          <SecHead id="an-maned" title={<>Slik går en <Marker>måned</Marker>.</>} lede="Først oppsett, så blir annonsene bedre for hver måned." />
          <ul className="sop-list">
            {MONTH.map(([h, p]) => (
              <li key={h}>
                <b>{h}</b>
                <span>{p}</span>
              </li>
            ))}
          </ul>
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
