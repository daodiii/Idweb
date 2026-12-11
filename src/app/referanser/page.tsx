import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { quoteSentence } from "@/lib/home/testimonials";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Arrow } from "@/components/home/arrow";
import { Desk, Phone, WorkGrid, type WorkTile } from "@/components/sider/referanser/work-grid";
import "@/styles/sider/referanser.css";

export const metadata: Metadata = pageMetadata({
  title: "Kundecaser: nettsider vi har laget",
  description: "Slik laget vi nettsidene til MK Auto og Kongsvinger Tannhelse: hva kunden trengte, hva vi bygde og hva som skjer bak kulissene.",
  path: "/referanser",
});

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Kundecaser", href: "/referanser" },
];

/* The four clients the homepage shows, in their own colours. Only MK Auto and Kongsvinger Tannhelse have a case page;
   Iqra and Ringebu link nowhere (the homepage links no client domain, and Ringebu's still serves its older site), and
   carry a sentence from their own testimonial instead. */
const TILES: WorkTile[] = [
  {
    id: "kongsvinger",
    name: "Kongsvinger Tannhelse",
    trade: "Tannlege i Kongsvinger",
    tag: "tannlege",
    colour: "#1F3D45",
    href: "/referanser/kongsvinger-tannhelse",
    ratio: "4 / 5",
    film: "/videos/caser/kongsvinger.mp4",
    scene: (
      <>
        <Image className="rf-bg" src="/images/arbeid/kongsvinger-festning.webp" alt="" fill priority sizes="(max-width: 860px) 100vw, 600px" />
        <Phone className="rf-kong-p" src="/images/kunder/kongsvinger-tannhelse/forside-mobil.webp" w={600} h={11900} alt="Forsiden til Kongsvinger Tannhelse på mobil, med tegningen av byen fra festningen" />
      </>
    ),
  },
  {
    id: "mk",
    name: "MK Auto",
    trade: "Bruktbilforhandler i Oslo",
    tag: "bil",
    colour: "#151010",
    href: "/referanser/mk-auto",
    ratio: "5 / 4",
    film: "/videos/caser/mk-auto.mp4",
    scene: (
      <>
        <Desk className="rf-mk-d" src="/images/kunder/mk-auto/forside-pc.webp" h={5718} alt="Forsiden til MK Auto på PC: «Bruktbilforhandleren som prioriterer kunden»" />
        <Phone className="rf-mk-p" src="/images/arbeid/mk-auto-mobil-hd-v2.webp" alt="Samme forside på mobil" />
      </>
    ),
  },
  {
    id: "iqra",
    name: "Iqra Senter",
    trade: "Lærings- og aktivitetssenter i Oslo",
    tag: "organisasjon",
    colour: "#174234",
    quote: quoteSentence("iqra", "Vi er kjempefornøyde med resultatet."),
    ratio: "6 / 5",
    film: "/videos/caser/iqra.mp4",
    scene: (
      <>
        <Phone className="rf-iq-1" src="/images/arbeid/iqra-mobil-1-v2.webp" alt="Iqra Senter på mobil: «Dette tilbyr vi», med helgeskolen åpnet" />
        <Phone className="rf-iq-2" src="/images/arbeid/iqra-mobil-2-v2.webp" alt="Iqra Senter på mobil: «Hvilken dør er din?», med valgene for skoleplass, medlemskap og spørsmål" />
        <Phone className="rf-iq-3" src="/images/arbeid/iqra-mobil-3-v2.webp" alt="Iqra Senter på mobil: «Vi feirer sammen», med sommerskolen 2026" />
      </>
    ),
  },
  {
    id: "ringebu",
    name: "Ringebu Tannlegesenter",
    trade: "Tannlegesenter i Ringebu",
    tag: "tannlege",
    colour: "#F1E3D5",
    light: true,
    quote: quoteSentence("ringebu", "Ilyas Solutions ga oss en side langt over det vi kunne ha forventet."),
    ratio: "1 / 1",
    scene: (
      <>
        <div className="rf-desk rf-rb-d">
          <div className="rf-desk-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="rf-desk-view">
            <Image src="/images/arbeid/ringebu-desktop-hd.webp" alt="Forsiden til Ringebu Tannlegesenter på PC: «Hos oss er du i trygge hender», med bilder fra klinikken" width={2880} height={1800} loading="eager" fetchPriority="low" sizes="(max-width: 860px) 80vw, 480px" />
          </div>
        </div>
        <Phone className="rf-rb-p" src="/images/arbeid/ringebu-mobil-v2.webp" alt="Forsiden til Ringebu Tannlegesenter på mobil: «Har du noen av disse plagene?» med symptomene som mapper" />
      </>
    ),
  },
];

/** The close: the four client colours side by side, and the last field left for the next client. */
const SWATCHES = [
  { name: "Kongsvinger Tannhelse", colour: "#1F3D45" },
  { name: "MK Auto", colour: "#151010" },
  { name: "Iqra Senter", colour: "#174234" },
  { name: "Ringebu Tannlegesenter", colour: "#F1E3D5", light: true },
];

/** The client cases: every client a tile in its own colour, filterable by trade, then a close in the clients' colours. */
export default function KundecaserPage() {
  return (
    <div className="ka pg-ref">
      <BreadcrumbJsonLd items={CRUMBS} />

      <section className="rf-head" aria-labelledby="rf-h1">
        <div className="wrap">
          <nav className="rf-crumbs" aria-label="Brødsmuler">
            <Link href="/">Hjem</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Kundecaser</span>
          </nav>
          <div className="rf-head-g">
            <h1 id="rf-h1">Kundecaser</h1>
          </div>
        </div>
      </section>

      <section className="rf-work" aria-label="Kunder">
        <div className="wrap">
          <WorkGrid
            tiles={TILES}
            lede={<p className="rf-lede">Fire av kundene våre, hver i sin egen farge. Les hvordan vi laget sidene til MK Auto og Kongsvinger Tannhelse.</p>}
          />
        </div>
      </section>

      <section className="rf-end" aria-labelledby="rf-end-h">
        <div className="rf-strip" aria-hidden="true">
          {SWATCHES.map((s) => (
            <span key={s.name} className={s.light ? "is-light" : undefined} style={{ background: s.colour }}>
              {s.name}
            </span>
          ))}
        </div>
        <div className="rf-end-field">
          <div className="wrap rf-end-g">
            <h2 id="rf-end-h">Skal vi lage deres?</h2>
            <div>
              <p>Fortell hva bedriften trenger, så viser vi hvordan siden deres kan bli.</p>
              <Link href="/kontakt" className="btn">
                Book en gratis prat <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
