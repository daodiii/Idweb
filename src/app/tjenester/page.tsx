import type { Metadata } from "next";
import { QuoteSection } from "@/components/home/quote-section";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { HEAD, SECTION } from "@/components/tjenester/oversikt-content";
import { BookButton, ServiceShell } from "@/components/tjenester/service-parts";
import { ServiceBento } from "@/components/sider/tjenester/service-bento";
import { SEO } from "@/lib/content/seo";
import { pageMetadata } from "@/lib/metadata";
import "@/styles/sider/tjenester.css";

export const metadata: Metadata = pageMetadata({ title: SEO.services.title, description: SEO.services.description, path: "/tjenester" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Tjenester", href: "/tjenester" },
];

const PAINT = "/images/hero/tegnet/fjord-dag";

/**
 * The services overview, calm: one rounded painted panel with the headline, a narrow intro, then the eight services as quiet
 * cards that each show one small piece of the service, then the quote request.
 */
export default function TjenesterPage() {
  return (
    <ServiceShell>
      <div className="pg-tjenester">
        <BreadcrumbJsonLd items={CRUMBS} />
        <section className="tc-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <nav className="tc-crumbs" aria-label="Brødsmuler">
              <ol>
                <li aria-current="page">Tjenester</li>
              </ol>
            </nav>
          </div>
          <div className="tc-panel">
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
            <div className="tc-panel-text">
              <h1 id="sp-h1">Alt bedriften trenger på nett.</h1>
              <p>Nettsiden, systemene bak og driften etterpå, fra én leverandør.</p>
              <BookButton />
            </div>
          </div>
        </section>

        <section className="tc-intro" aria-labelledby="tc-all-h">
          <div className="wrap">
            <div className="tc-intro-in">
              <h2 id="tc-all-h">{SECTION.title}</h2>
              <p>
                {HEAD.lede} {SECTION.lede}
              </p>
            </div>
          </div>
        </section>

        <section className="tc-cards" aria-label="Tjenestene">
          <div className="wrap">
            <ServiceBento />
          </div>
        </section>

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
