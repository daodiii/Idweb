import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CASES } from "@/lib/content/kundecase";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHead } from "@/components/klar/page-head";
import { CtaCard } from "@/components/klar/cta-card";
import { Arrow } from "@/components/home/arrow";
import "@/styles/kundecase.css";

export const metadata: Metadata = pageMetadata({
  title: "Kundecaser: nettsider vi har laget",
  description: "Slik laget vi nettsidene til MK Auto og Kongsvinger Tannhelse: hva kunden trengte, hva vi bygde og hva som skjer bak kulissene.",
  path: "/referanser",
});

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Kundecaser", href: "/referanser" },
];

/** The client cases, and nothing else: one card per case, each the way in to its page under /referanser/<slug>. */
export default function KundecaserPage() {
  return (
    <div className="ka kc">
      <BreadcrumbJsonLd items={CRUMBS} />

      <PageHead crumbs={CRUMBS} title="Kundecaser" lede="Slik laget vi nettsidene til MK Auto og Kongsvinger Tannhelse, og flere sider vi har laget for kundene våre." />

      <section className="kc-sec" aria-label="Kundecaser">
        <div className="wrap">
          <ul className="kc-cases">
            {CASES.map((c, i) => (
              <li key={c.slug}>
                <Link href={`/referanser/${c.slug}`} className="kc-case">
                  <span className="kc-case-img">
                    <Image
                      src={`/images/kunder/${c.slug}/hero-desktop.webp`}
                      alt={`Forsiden til ${c.name}`}
                      width={2400}
                      height={1500}
                      sizes="(max-width: 860px) 100vw, 560px"
                      priority={i === 0}
                    />
                  </span>
                  <span className="kc-case-t">
                    <b>{c.name}</b>
                    <span>{c.headline}</span>
                    <span className="link">
                      Se casen <Arrow size={14} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the two other clients on the homepage, so both pages show the same work; no full case yet, and no link to a
          client domain that still serves an older site */}
      <section className="kc-more" aria-labelledby="kc-more-h">
        <div className="wrap">
          <h2 id="kc-more-h">Flere nettsider vi har laget</h2>
          <ul>
            <li>
              <figure>
                <span className="shot">
                  <Image src="/images/arbeid/ringebu-desktop-hd.webp" alt="Forsiden til Ringebu Tannlegesenter på PC: «Hos oss er du i trygge hender»" fill sizes="(max-width: 700px) 100vw, 560px" style={{ objectFit: "cover", objectPosition: "top" }} />
                </span>
                <figcaption><b>Ringebu Tannlegesenter</b> · Tannlegesenter i Ringebu</figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <span className="shot kc-phones">
                  {["iqra-mobil-1-v2", "iqra-mobil-2-v2", "iqra-mobil-3-v2"].map((f, i) => (
                    <span key={f} className="kc-phone">
                      <Image src={`/images/arbeid/${f}.webp`} alt={i === 1 ? "Iqra Senter på mobil: «Hvilken dør er din?»" : ""} fill sizes="160px" style={{ objectFit: "cover", objectPosition: "top" }} />
                    </span>
                  ))}
                </span>
                <figcaption><b>Iqra Senter</b> · Lærings- og aktivitetssenter i Oslo</figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </section>

      <CtaCard title="Skal vi lage deres?" text="Fortell hva bedriften trenger, så viser vi hvordan siden deres kan bli." button="Book en gratis prat" />
    </div>
  );
}
