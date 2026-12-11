import type { Metadata } from "next";
import { QuoteSection } from "@/components/home/quote-section";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { HEAD, SECTION } from "@/components/tjenester/oversikt-content";
import { ServiceShell } from "@/components/tjenester/service-parts";
import { NeedStage } from "@/components/sider/tjenester/need-stage";
import { ServiceBento } from "@/components/sider/tjenester/service-bento";
import { SEO } from "@/lib/content/seo";
import { pageMetadata } from "@/lib/metadata";
import { bricolage, figtree, youngSerif } from "@/lib/home/fonts";
import "@/styles/sider/tjenester.css";
import "@/styles/sider/mini-site.css";

export const metadata: Metadata = pageMetadata({ title: SEO.services.title, description: SEO.services.description, path: "/tjenester" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Tjenester", href: "/tjenester" },
];

/**
 * The services overview, short: a navy hero where the reader ticks what the business needs and a sheet fills with the services
 * that do it, then all eight on their own colour fields with their own working interfaces, then the quote request.
 */
export default function TjenesterPage() {
  return (
    <ServiceShell>
      <div className={`pg-tjenester ${bricolage.variable} ${figtree.variable} ${youngSerif.variable}`}>
        <BreadcrumbJsonLd items={CRUMBS} />
        <section className="tx-hero" aria-labelledby="sp-h1">
          <div className="wrap">
            <nav className="tx-crumbs" aria-label="Brødsmuler">
              <ol>
                <li aria-current="page">Tjenester</li>
              </ol>
            </nav>
            <div className="tx-hero-head">
              <h1 id="sp-h1">Alt bedriften trenger på nett.</h1>
              <p>Fra én leverandør. {HEAD.lede}</p>
            </div>
            <NeedStage />
          </div>
        </section>

        <section className="tx-all" aria-labelledby="tx-all-h">
          <div className="wrap">
            <div className="tx-all-head">
              <h2 id="tx-all-h">{SECTION.title}</h2>
              <p>{SECTION.lede}</p>
            </div>
            <ServiceBento />
          </div>
        </section>

        <QuoteSection />
      </div>
    </ServiceShell>
  );
}
