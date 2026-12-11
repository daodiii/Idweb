import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SEO } from "@/lib/content/seo";
import { CONTACT_INFO } from "@/lib/constants";
import { TESTIMONIALS } from "@/lib/home/testimonials";
import {
  ABOUT_HERO,
  ABOUT_NAMES,
  ABOUT_STORY,
  ABOUT_CHAPTERS,
  ABOUT_INITIATIVE,
  ABOUT_START_STEPS,
  ABOUT_TERMS,
  ABOUT_WHO,
  ABOUT_SOURCES,
  ABOUT_CTA,
} from "@/lib/content/about";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Arrow } from "@/components/home/arrow";
import { ClientTiles } from "@/components/home/logo-ticker";
import { BriefStepper } from "@/components/sider/om-oss/brief-stepper";
import "@/styles/sider/om-oss.css";

export const metadata: Metadata = pageMetadata({ title: SEO.about.title, description: SEO.about.description, path: "/om-oss" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Om oss", href: "/om-oss" },
];

const [RAHMA, IQRA, RINGEBU, BROBEKK] = ABOUT_CHAPTERS;

/** The winter fjord, painted for this page in the hero's brush (scripts/illustrations/fjord, light «vinter»). */
const WINTER = "/images/sider/om-oss/fjord-vinter";
const WINTER_ALT = "Malt fjord en desemberettermiddag i blåtimen, med snø i liene, lys i vinduene og en ferje på vannet";

/** A quote spread edge to edge: each line's words pushed apart, first word on the left margin, last on the right. */
function Spread({ lines }: { lines: string[][] }) {
  return (
    <>
      {lines.map((words, i) => (
        <span key={i} className="oo-spread-l">
          {words.map((w, j) => (
            <span key={j}>{w}</span>
          ))}
        </span>
      ))}
    </>
  );
}

/** Split a quote into lines of words, so the guillemets stay attached to the first and last word. */
function linesOf(quote: string, breaks: number[]): string[][] {
  const words = `«${quote}»`.split(" ");
  const out: string[][] = [];
  let start = 0;
  for (const end of [...breaks, words.length]) {
    out.push(words.slice(start, end));
    start = end;
  }
  return out;
}

/**
 * Om oss, «Du snakker med den som bygger»: a long read in chapters. The hero sentence holds a strip of the painted winter
 * fjord where a word would be; the story of the three names follows, the painting opens to full width, then four
 * chapters each open on one client's own sentence on that client's colour, each in its own composition. The live
 * thing is the five-step walk from first message to launched site. The full quotes close the page as its sources, and
 * the call to action turns the hero sentence round. Styles: src/styles/sider/om-oss.css, all under .pg-om-oss.
 */
export default function OmOssPage() {
  return (
    <div className="ka pg-om-oss">
      <BreadcrumbJsonLd items={CRUMBS} />

      {/* ---------- the sentence, with the painting where a word would be ---------- */}
      <section className="oo-hero">
        <div className="oo-wrap">
          <nav className="crumbs" aria-label="Brødsmuler">
            <ol>
              <li>
                <Link href="/">Hjem</Link>
              </li>
              <li aria-current="page">Om oss</li>
            </ol>
          </nav>
          <h1 className="oo-sentence">
            <span className="oo-sr">Om Ilyas Solutions: </span>
            <span className="oo-sentence-a">{ABOUT_HERO.before}</span>
            <span className="oo-strip" aria-hidden="true">
              <picture>
                <source type="image/avif" srcSet={`${WINTER}-1280.avif 1280w, ${WINTER}-1920.avif 1920w`} sizes="(max-width: 700px) 92vw, 46vw" />
                <img src={`${WINTER}-1280.webp`} srcSet={`${WINTER}-1280.webp 1280w, ${WINTER}-1920.webp 1920w`} sizes="(max-width: 700px) 92vw, 46vw" alt="" width={1280} height={800} fetchPriority="high" />
              </picture>
            </span>
            <span className="oo-sentence-b">{ABOUT_HERO.after}</span>
          </h1>
          <div className="oo-hero-foot">
            <p>{ABOUT_HERO.lede}</p>
            <Link href="/kontakt" className="btn oo-btn">
              Ta kontakt <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- the three names ---------- */}
      <section className="oo-names" aria-labelledby="oo-names-h">
        <div className="oo-wrap oo-names-grid">
          <h2 id="oo-names-h">{ABOUT_STORY.heading}</h2>
          <ol className="oo-names-list">
            {ABOUT_NAMES.map((n, i) => (
              <li key={n.name} className={i === ABOUT_NAMES.length - 1 ? "now" : undefined}>
                <span className="oo-name">{n.name}</span>
                <span className="oo-name-note">{n.note}</span>
              </li>
            ))}
          </ol>
          <div className="oo-names-text">
            {ABOUT_STORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- the painting opens to full width ---------- */}
      <figure className="oo-plate">
        <div className="oo-plate-img">
          <picture>
            <source type="image/avif" srcSet={`${WINTER}-1280.avif 1280w, ${WINTER}-1920.avif 1920w, ${WINTER}-2560.avif 2560w`} sizes="100vw" />
            <img src={`${WINTER}-1920.webp`} srcSet={`${WINTER}-1280.webp 1280w, ${WINTER}-1920.webp 1920w, ${WINTER}-2560.webp 2560w`} sizes="100vw" alt={WINTER_ALT} width={1920} height={1200} loading="lazy" decoding="async" />
          </picture>
        </div>
        <figcaption className="oo-wrap">Malt for denne siden, med samme pensel som fjorden på forsiden: desember, da navnet ble Ilyas Solutions.</figcaption>
      </figure>

      {/* ---------- chapter: initiative, Center Rahma's words spread across their green ---------- */}
      <section className="oo-ch oo-rahma" aria-labelledby="oo-ch-rahma">
        <figure className="oo-band">
          <blockquote className="oo-wrap oo-spread">
            <p>
              <Spread lines={linesOf(RAHMA.quote, [4, 6])} />
            </p>
          </blockquote>
          <figcaption className="oo-wrap oo-band-by">
            <span>{RAHMA.name}</span>
            <span>om {RAHMA.theme.toLowerCase()}</span>
          </figcaption>
        </figure>
        <div className="oo-wrap oo-ch-row">
          <h2 id="oo-ch-rahma">{RAHMA.title}</h2>
          <div className="oo-ch-body">
            <p>{RAHMA.text}</p>
            <ul className="oo-said">
              {ABOUT_INITIATIVE.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- chapter: safety, Iqra's sentence held on their green while the steps pass ---------- */}
      <section className="oo-ch oo-iqra" aria-labelledby="oo-ch-iqra">
        <div className="oo-iqra-grid">
          <figure className="oo-iqra-q">
            <blockquote>
              <p>«{IQRA.quote}»</p>
            </blockquote>
            <figcaption>{IQRA.name}</figcaption>
          </figure>
          <div className="oo-iqra-a">
            <h2 id="oo-ch-iqra">{IQRA.title}</h2>
            <p>{IQRA.text}</p>
            <ol className="oo-iqra-steps">
              {ABOUT_START_STEPS.map((s) => (
                <li key={s.title}>
                  <b>{s.title}</b> {s.text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- chapter: own expression, Ringebu's words over the site that proves them ---------- */}
      <section className="oo-ch oo-ringebu" aria-labelledby="oo-ch-ringebu">
        <div className="oo-wrap">
          <figure className="oo-ringebu-q">
            <blockquote>
              <p>«{RINGEBU.quote}»</p>
            </blockquote>
            <figcaption>{RINGEBU.name}</figcaption>
          </figure>
          <div className="oo-ringebu-shot" data-ui>
            <div className="oo-ringebu-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>kongsvingertannhelse.no</span>
            </div>
            <Image
              src="/images/kunder/kongsvinger-tannhelse/hero-desktop.webp"
              alt="Forsiden til Kongsvinger Tannhelse, med byen tegnet slik den ser ut fra festningen"
              width={2400}
              height={1500}
              sizes="(max-width: 900px) 100vw, 1100px"
            />
          </div>
          <div className="oo-ch-row oo-on-dark">
            <h2 id="oo-ch-ringebu">{RINGEBU.title}</h2>
            <div className="oo-ch-body">
              <p>{RINGEBU.text}</p>
              <Link href="/referanser" className="oo-more">
                Se alle kundecasene <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- chapter: overview, Brobekk's sentence beside the agreement itself ---------- */}
      <section className="oo-ch oo-brobekk" aria-labelledby="oo-ch-brobekk">
        <div className="oo-wrap oo-brobekk-grid">
          <div className="oo-brobekk-a">
            <figure className="oo-brobekk-q">
              <figcaption>{BROBEKK.name}</figcaption>
              <blockquote>
                <p>«{BROBEKK.quote}»</p>
              </blockquote>
            </figure>
            <h2 id="oo-ch-brobekk">{BROBEKK.title}</h2>
            <p>{BROBEKK.text}</p>
          </div>
          <div className="oo-paper-field">
            <div className="oo-paper" data-ui>
              <p className="oo-paper-t">Avtale om ny nettside</p>
              <dl>
                {ABOUT_TERMS.map((t) => (
                  <div key={t.label}>
                    <dt>{t.label}</dt>
                    <dd>{t.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="oo-paper-sign">Godkjent av deg, før vi bygger.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- the live thing: first message to launched site ---------- */}
      <section className="oo-who" aria-labelledby="oo-who-h">
        <div className="oo-wrap">
          <div className="oo-who-head">
            <h2 id="oo-who-h">{ABOUT_WHO.heading}</h2>
            <p>{ABOUT_WHO.lede}</p>
          </div>
          <BriefStepper />
          <p className="oo-legal">{ABOUT_WHO.legal}</p>
        </div>
      </section>

      {/* ---------- the sources: every quote in full ---------- */}
      <section className="oo-sources" aria-labelledby="oo-sources-h">
        <div className="oo-wrap">
          <div className="oo-sources-head">
            <h2 id="oo-sources-h">{ABOUT_SOURCES.heading}</h2>
            <p>{ABOUT_SOURCES.note}</p>
          </div>
          <div className="oo-sources-list">
            {TESTIMONIALS.map((t) => (
              <figure key={t.id} className={`oo-src oo-src-${t.id}`}>
                <figcaption>{t.client}</figcaption>
                <blockquote>
                  {t.quote.map((para, j) => (
                    <p key={j}>
                      {j === 0 && "«"}
                      {para}
                      {j === t.quote.length - 1 && "»"}
                    </p>
                  ))}
                </blockquote>
              </figure>
            ))}
          </div>
          <div className="oo-tiles" aria-label="Kunder vi har laget nettsider for">
            <ClientTiles />
          </div>
        </div>
      </section>

      {/* ---------- the close: the hero sentence turned into an invitation ---------- */}
      <section className="oo-cta" aria-labelledby="oo-cta-h">
        <div className="oo-wrap">
          <h2 id="oo-cta-h" className="oo-sentence">
            <span className="oo-sentence-a">{ABOUT_CTA.before}</span>
            <span className="oo-strip" aria-hidden="true">
              <picture>
                <source type="image/avif" srcSet={`${WINTER}-1280.avif 1280w`} sizes="46vw" />
                <img src={`${WINTER}-1280.webp`} alt="" width={1280} height={800} loading="lazy" decoding="async" />
              </picture>
            </span>
            <span className="oo-sentence-b">{ABOUT_CTA.after}</span>
          </h2>
          <div className="oo-cta-foot">
            <p>{ABOUT_CTA.description}</p>
            <div className="oo-cta-act">
              <a href={CONTACT_INFO.phoneHref} className="oo-cta-tel">
                {CONTACT_INFO.phone}
              </a>
              <Link href="/#kontakt" className="btn oo-btn oo-btn-light">
                {ABOUT_CTA.buttonText} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
