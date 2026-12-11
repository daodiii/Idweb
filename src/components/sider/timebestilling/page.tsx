import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { Marker } from "@/components/home/marker";
import { QuoteSection } from "@/components/home/quote-section";
import { ReadMore } from "@/components/tjenester/read-more";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { ClosePanel, PortalCard } from "@/components/tjenester/booking-parts";
import { DAYS, FAQS, SLOTS } from "@/components/tjenester/timebestilling-content";
import { DayRibbon } from "@/components/sider/timebestilling/ribbon";
import { TryBooking } from "@/components/sider/timebestilling/try-booking";
import { JourneyBar } from "@/components/sider/timebestilling/journey-bar";
import "@/styles/sider/timebestilling.css";

/** Taken times in the example week (Ida, Jon and Sara on «Kommende timer», Kari from the ribbon), so the customer's week leaves them out. */
const TAKEN = new Set(["Tir 10:30", "Tir 13:30", "Ons 09:00", "Tor 12:00"]);

/**
 * «Timebestilling», built on one idea: customers book while you sleep. A 24-hour ribbon opens the page, the yellow field lets the
 * visitor book on the example clinic's phone and watch the e-mails arrive, the stages bar shows what happens between the booking
 * and the appointment, and the week shows what the customer sees when you close a day. The night returns in the statement band
 * and the close. All the copy and facts come from timebestilling-content.ts and the earlier page.
 */
export function TimebestillingSide() {
  const meta = SERVICE_PAGES.timebestilling;
  return (
    <ServiceShell>
      <ServiceJsonLd name={meta.name} description={meta.description} slug="timebestilling" />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Tjenester", href: "/tjenester" },
          { name: meta.name, href: "/tjenester/timebestilling" },
        ]}
      />
      <div className="pg-tb">
        <section className="tbs-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="Timebestilling" />
            <div className="tbs-hero-row">
            <h1 id="sp-h1" className="tbs-h1">
              <span className="tbs-line">
                <span>Timebestilling,</span>
              </span>
              <span className="tbs-line">
                <span>
                  også om <Marker>natten</Marker>.
                </span>
              </span>
            </h1>
            <div className="tbs-hero-foot">
              <p className="tbs-lede">
                Vi legger timebestillingen inn på nettsiden deres. Kunden velger behandling, dag og klokkeslett og får bekreftelse med kalenderinvitasjon.
              </p>
              <BookButton />
            </div>
            </div>
          </div>
          <div className="wrap tbs-rib-wrap">
            <DayRibbon />
          </div>
        </section>

        <section className="tbs-yellow" aria-labelledby="tb-prov">
          <div className="wrap tbs-yellow-in">
            <div className="tbs-yellow-head">
              <h2 id="tb-prov">Velg en tid og se hva som skjer.</h2>
              <p>Du er Ida, kunden i eksemplet. Bestill en time, så ser du e-postene timebestillingen sender, med bedriftens navn som avsender.</p>
            </div>
            <TryBooking />
          </div>
        </section>

        <section className="tbs-sec" aria-labelledby="tb-skjer">
          <div className="wrap">
            <div className="tbs-sec-head">
              <h2 id="tb-skjer">Fra bestilling til time.</h2>
              <p>Bekreftelse, påminnelse og avbestilling går til kunden av seg selv. Dere får beskjed om hver nye time. Velg et steg for å lese hva som sendes.</p>
            </div>
            <JourneyBar />
          </div>
        </section>

        <section className="tbs-sec tbs-cal" aria-labelledby="tb-kalender">
          <div className="wrap">
            <div className="tbs-cal-grid">
              <div className="tbs-cal-left">
                <h2 id="tb-kalender">Dere styrer kalenderen.</h2>
                <p>
                  I portalen ser dere kommende timer og kan avbestille. Skal dere på kurs eller ha ferie, stenger dere tiden, og den forsvinner fra bestillingen.
                </p>
                <div className="tbs-portal-pair">
                  <PortalCard />
                  <ClosePanel />
                </div>
              </div>
              <figure className="tbs-week" aria-labelledby="tbs-week-cap">
                <div className="tbs-week-win" data-ui="">
                  <div className="tbs-week-top">
                    <b>Bjølsen Fysioterapi</b>
                    <span>Ledige tider denne uken</span>
                  </div>
                  <div className="tbs-week-cols">
                    {DAYS.map(([d, n]) => (
                      <div key={d} className={d === "Fre" ? "tbs-col shut" : "tbs-col"}>
                        <b>
                          {d} <span>{n}.</span>
                        </b>
                        {d === "Fre" ? (
                          <span className="tbs-shut">Stengt</span>
                        ) : (
                          SLOTS.filter((t) => !TAKEN.has(`${d} ${t}`)).map((t) => <span key={t}>{t}</span>)
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <figcaption id="tbs-week-cap">Slik ser kunden uken etter at fredagen er stengt. Timene til Sara, Kari, Jon og Ida er borte fra listen, fordi de er tatt.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="tbs-night" aria-labelledby="tb-aldri">
          <div className="wrap">
            <h2 id="tb-aldri">Tatt eller stengt vises aldri.</h2>
            <p>Og databasen stopper to timer på samme tid, selv om to kunder trykker samtidig.</p>
          </div>
        </section>

        <section className="tbs-faq" aria-labelledby="tb-faq">
          <div className="wrap">
            <h2 id="tb-faq">Spørsmål om timebestilling</h2>
            <div className="tbs-faq-list">
              {FAQS.map((f, i) => (
                <details key={f.question} open={i === 0}>
                  <summary>
                    {f.question}
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M5 8l5 5 5-5" />
                    </svg>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
              <p className="tbs-faq-more">
                Finner du ikke svaret? <a href="#kontakt">Send oss en melding.</a>
              </p>
            </div>
          </div>
        </section>

        <div className="tbs-more">
          <ReadMore side="timebestilling" />
        </div>

      </div>

      <QuoteSection />
    </ServiceShell>
  );
}
