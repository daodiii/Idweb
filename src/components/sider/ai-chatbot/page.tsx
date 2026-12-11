import type { ReactNode } from "react";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { QuoteSection } from "@/components/home/quote-section";
import { ReadMore } from "@/components/tjenester/read-more";
import { SERVICE_PAGES } from "@/components/tjenester/pages";
import { BookButton, Crumbs, ServiceShell } from "@/components/tjenester/service-parts";
import { ChatWindow, ReviewCard, SiteStack } from "@/components/tjenester/chat-parts";
import { NightDemo } from "@/components/tjenester/night-demo";
import { CHECK, FAQS, PROMISES, QAS, TRAIN, TRUST } from "@/components/tjenester/chatbot-content";
import { LiveChat } from "@/components/sider/ai-chatbot/live-chat";
import { Typed } from "@/components/sider/ai-chatbot/typed";
import "@/styles/sider/ai-chatbot.css";

/** The visitor's side of the thread: a question, set as the section's heading. */
function Ask({ id, children, as = "h2" }: { id?: string; children: ReactNode; as?: "h2" | "h3" }) {
  const Tag = as;
  return (
    <div className="chs-me">
      <Tag id={id} className="chs-me-b">
        {children}
      </Tag>
    </div>
  );
}

/**
 * «AI-chatbot», built on one idea: the page is a conversation. The hero is a chat you can use (tap a question, and the facts it
 * answers from light up). Below it, every section is a question the visitor would ask, set as a navy bubble on the right, and the
 * answer arrives on the left, typed out once as it comes into view. The evening demo sits in the one green band. All copy is from
 * chatbot-content.ts and the earlier page.
 */
export function AiChatbotSide() {
  const meta = SERVICE_PAGES["ai-chatbot"];
  return (
    <ServiceShell>
      <ServiceJsonLd name={meta.name} description={meta.description} slug="ai-chatbot" />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Tjenester", href: "/tjenester" },
          { name: meta.name, href: "/tjenester/ai-chatbot" },
        ]}
      />
      <div className="pg-ch">
        <section className="chs-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <Crumbs current="AI-chatbot" />
          </div>
          <div className="wrap chs-hero-in">
            <div className="chs-hero-text">
              <h1 id="sp-h1">
                <span className="chs-h1-l">En AI-chatbot som</span> <span className="chs-h1-l">kjenner bedriften.</span>
              </h1>
              <p className="chs-lede">
                Vi setter den på nettsiden deres. Den svarer kundene hele døgnet ut fra fakta om bedriften deres, og sender dere dem som vil bestille eller bli ringt opp.
              </p>
              <ul className="chs-promises">
                {PROMISES.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <BookButton />
            </div>
            <LiveChat />
          </div>
        </section>

        <div className="chs-thread">
          <section className="chs-turn" aria-labelledby="ch-natt">
            <div className="wrap">
              <Ask id="ch-natt">Hva skjer når dere har stengt?</Ask>
              <Typed className="chs-bot">
                <p>Da svarer den likevel. Følg én kveld, steg for steg. Til venstre ser du hva kunden ser, til høyre hva bedriften har i samme øyeblikk.</p>
              </Typed>
            </div>
            <div className="chs-green" data-ui="">
              <div className="wrap">
                <NightDemo />
              </div>
            </div>
          </section>

          <section className="chs-turn" aria-labelledby="ch-lart">
            <div className="wrap">
              <Ask id="ch-lart">Hvor får den svarene fra?</Ask>
              <Typed className="chs-bot">
                <p>Fra nettsiden deres. Vi lager et utkast fra sidene dere allerede har, og leser gjennom alt før noe går ut. Den legges inn med én linje kode.</p>
              </Typed>
              <ol className="chs-train">
                {TRAIN.map((s, i) => (
                  <li key={s.t}>
                    <Typed className="chs-attach" delay={i * 260}>
                      <div className="chs-attach-pic" data-ui="">
                        {i === 0 && <SiteStack />}
                        {i === 1 && <ReviewCard />}
                        {i === 2 && <ChatWindow messages={[{ from: "me", text: QAS[2].q }, { from: "bot", text: QAS[2].a }]} input={false} className="ch-small" />}
                      </div>
                      <h3>{s.t}</h3>
                      <p>{s.p}</p>
                    </Typed>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="chs-turn" aria-labelledby="ch-passer">
            <div className="wrap">
              <Ask id="ch-passer">Kan vi stole på den?</Ask>
              <Typed className="chs-bot">
                <p>Dette setter vi opp, og sjekker, for at den skal være til å stole på.</p>
              </Typed>
              <ul className="chs-trust">
                {TRUST.map(([h, p], i) => (
                  <li key={h}>
                    <Typed className="chs-bot chs-bot-s" delay={i * 180}>
                      <b>{h}.</b> {p}
                    </Typed>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="chs-turn chs-check" aria-labelledby="ch-etterpa">
            <div className="wrap">
              <Ask id="ch-etterpa">Hvem følger med etterpå?</Ask>
              <Typed className="chs-bot chs-bot-xl">
                <p>Vi sjekker samtalene etterpå.</p>
                <p className="chs-sub">{CHECK}</p>
              </Typed>
            </div>
          </section>

          <section className="chs-turn chs-faq" aria-labelledby="ch-faq">
            <div className="wrap">
              <h2 id="ch-faq" className="chs-day">
                Spørsmål og svar om AI-chatbot
              </h2>
              {FAQS.map((f) => (
                <div key={f.question} className="chs-pair">
                  <Ask as="h3">{f.question}</Ask>
                  <Typed className="chs-bot">
                    <p>{f.answer}</p>
                  </Typed>
                </div>
              ))}
              <p className="chs-more-q">
                Finner du ikke svaret? <a href="#kontakt">Send oss en melding.</a>
              </p>
            </div>
          </section>
        </div>

        <div className="chs-more">
          <ReadMore side="ai-chatbot" />
        </div>
      </div>

      <QuoteSection />
    </ServiceShell>
  );
}
