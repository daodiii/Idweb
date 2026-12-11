import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { Marker } from "@/components/home/marker";
import { QuoteSection } from "@/components/home/quote-section";
import { ReadMore } from "@/components/tjenester/read-more";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { NightLog, Thread } from "@/components/tjenester/mnt-parts";
import { FAQS, HONEST, INCLUDED, KIND_LABEL, PROMISES, type NightKind } from "@/components/tjenester/vedlikehold-content";
import { StatusBoard } from "@/components/sider/vedlikehold/board";
import "@/styles/sider/vedlikehold.css";

const NIGHTS: { kind: NightKind; text: string }[] = [
  { kind: "backup", text: "Hver natt tas en sikkerhetskopi av siden." },
  { kind: "update", text: "Oppdateringer bygges på en testkopi først, og går ut når de er sjekket." },
  { kind: "fix", text: "Sjekkene finner feil, og vi retter det vi har bygd." },
  { kind: "cert", text: "Sertifikatet fornyes av seg selv, uten at dere trenger å huske det." },
];

/**
 * «Drift og vedlikehold», built on one idea: someone is on watch, all the time. The one dark navy page. The hero carries a status
 * board for an example site, with the real clock in Oslo and a countdown to the next nightly backup; then the four things that
 * happen at night, what the monthly price covers (with a message thread), and the honest line about errors. All copy is from
 * vedlikehold-content.ts and the earlier page; the price line is word for word.
 */
export function VedlikeholdSide() {
  const meta = SERVICE_PAGES.vedlikehold;
  return (
    <ServiceShell>
      <ServiceJsonLd name={meta.name} description={meta.description} slug="vedlikehold" />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Tjenester", href: "/tjenester" },
          { name: meta.name, href: "/tjenester/vedlikehold" },
        ]}
      />
      <div className="pg-vh">
        <section className="vhs-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Drift og vedlikehold" />
            <div className="vhs-hero-grid">
              <div>
            <h1 id="sp-h1">
                  <span className="vhs-h1-line">
                    Vi <Marker>passer</Marker> på nettsiden
                  </span>{" "}
                  <span className="vhs-h1-line">etter lansering.</span>
            </h1>
                <p className="vhs-lede">Sikkerhetskopier, oppdateringer og sjekker går av seg selv hver natt. Trenger dere en endring, sender dere bare en melding.</p>
                <ul className="vhs-promises">
                  {PROMISES.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="vhs-price">
                  <b>Fra 790 kr i måneden</b> eks. mva · ingen bindingstid
                </p>
                <BookButton />
              </div>
              <StatusBoard />
            </div>
          </div>
        </section>

        <section className="vhs-night" aria-labelledby="vh-natt">
          <div className="wrap">
            <div className="vhs-head">
              <h2 id="vh-natt">Mens dere sover.</h2>
              <p>Dette er det som skjer på siden om natten, uten at dere trenger å gjøre noe.</p>
            </div>
            <ol className="vhs-nights">
              {NIGHTS.map((n) => (
                <li key={n.kind}>
                  <NightLog kind={n.kind} />
                  <h3>{KIND_LABEL[n.kind]}</h3>
                  <p>{n.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="vhs-price-sec" aria-labelledby="vh-pris">
          <div className="wrap vhs-split">
            <div>
              <h2 id="vh-pris">Dette er med for 790 kr i måneden.</h2>
              <p className="vhs-sub">
                790 kr er prisen for en vanlig bedriftsside, eks. mva. Har siden nettbutikk, timebestilling eller kundeportal, er det mer å passe på. Da får dere en fast månedspris før dere bestemmer dere.
              </p>
              <ul className="vhs-included">
                {INCLUDED.map(([h, p]) => (
                  <li key={h}>
                    <b>{h}</b>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="vhs-price-acts">
                <BookButton />
              </div>
            </div>
            <div className="vhs-thread" data-ui="">
              <Thread
                messages={[
                  { from: "me", text: "Kan dere legge til en ny ansatt på Om oss?" },
                  { from: "bot", text: "Gjort. Den nye ansatte står på siden." },
                ]}
              />
              <p>Små endringer i tekst, bilder og åpningstider er med i prisen. Større ting, som en ny side eller en ny funksjon, får dere pris på før vi starter.</p>
            </div>
          </div>
        </section>

        <section className="vhs-honest" aria-labelledby="vh-feil">
          <div className="wrap">
            <h2 id="vh-feil">Ingen kan love at en side aldri får feil.</h2>
            <p>{HONEST}</p>
          </div>
        </section>

        <section className="vhs-faq" aria-labelledby="vh-faq">
          <div className="wrap vhs-faq-grid">
            <div className="vhs-faq-head">
              <h2 id="vh-faq">Spørsmål om vedlikehold</h2>
              <p>
                Finner du ikke svaret? <a href="#kontakt">Send oss en melding.</a>
              </p>
            </div>
            <div className="vhs-faq-list">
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
      </div>

      <div className="pg-vh-more">
        <ReadMore side="vedlikehold" />
      </div>

      <QuoteSection />
    </ServiceShell>
  );
}
