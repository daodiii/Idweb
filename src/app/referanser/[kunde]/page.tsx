import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CASES, getCase, nextCase } from "@/lib/content/kundecase";
import { Walkthrough } from "@/components/sider/kundecase/walkthrough";
import { Rise } from "@/components/sider/kundecase/rise";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Arrow } from "@/components/home/arrow";
import "@/styles/a-klar-calm.css";
import "@/styles/sider/kundecase.css";

type Props = { params: Promise<{ kunde: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ kunde: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).kunde);
  if (!c) return {};
  return pageMetadata({ title: c.metaTitle, description: c.metaDescription, path: `/referanser/${c.slug}` });
}

/**
 * A client case: the client's own colour carries the top of the page, where their real front page scrolls by in a
 * large frame with the parts that matter pinned beside it (PC or mobil). Then the pages inside the site as a band of
 * unequal panels, what nobody sees, the next client on that client's colour, and the call to action.
 * Every heading and text block hangs from one axis at 40 % of the content width. Styles: sider/kundecase.css (.pg-kc).
 */
export default async function KundecasePage({ params }: Props) {
  const c = getCase((await params).kunde);
  if (!c) notFound();
  const next = nextCase(c.slug);
  const img = (slug: string, name: string) => `/images/kunder/${slug}/${name}.webp`;
  const onHome = c.steps.filter((s) => s.home);
  const inside = c.steps.filter((s) => !s.home);

  return (
    <div className="ka calm pg-kc" style={{ "--cc": c.colour } as CSSProperties}>
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Kundecaser", href: "/referanser" },
          { name: c.name, href: `/referanser/${c.slug}` },
        ]}
      />

      <div className="kc-field">
        <section className="kc-hero" aria-labelledby="kc-h1">
          <div className="wrap kc-g">
            <div className="kc-hero-side">
              <nav className="kc-crumbs" aria-label="Brødsmuler">
                <Link href="/referanser">Kundecaser</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{c.name}</span>
              </nav>
              <dl className="kc-facts">
                <div>
                  <dt>Kunde</dt>
                  <dd>{c.name}</dd>
                </div>
                <div>
                  <dt>Hva og hvor</dt>
                  <dd>{c.trade}</dd>
                </div>
                <div>
                  <dt>Nettsiden</dt>
                  <dd>
                    <a href={c.url} target="_blank" rel="noopener">
                      {c.host}
                      <span className="kc-sr"> (åpnes i ny fane)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="kc-hero-main">
              <h1 id="kc-h1">
                <span className="kc-h1-label">{c.name}.</span> {c.headline}
              </h1>
              <p className="kc-lede">{c.lede}</p>
            </div>
          </div>
        </section>

        <Walkthrough slug={c.slug} name={c.name} host={c.host} notes={onHome} homeHeight={c.homeHeight} />
      </div>

      {inside.length > 0 && (
        <section className="kc-inside" aria-labelledby="kc-inside-h">
          <div className="wrap kc-g">
            <div />
            <Rise className="kc-inside-head">
              <h2 id="kc-inside-h">Inne på siden</h2>
              <p>Sidene bak forsiden, slik de så ut på {c.host} i oktober 2026.</p>
            </Rise>
          </div>
          <ul className="kc-panels">
            {inside.map((s, i) => (
              <li key={s.img} tabIndex={0} style={{ "--g": [5, 3, 4, 3][i % 4] } as CSSProperties}>
                <div className="kc-panel-img">
                  <Image src={img(c.slug, s.img)} alt={`${s.title} på ${c.host}`} width={1600} height={1000} sizes="(max-width: 760px) 100vw, 50vw" />
                </div>
                <div className="kc-panel-t">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="kc-behind" aria-labelledby="kc-behind-h">
        <div className="wrap kc-g">
          <Rise className="kc-behind-head">
            <h2 id="kc-behind-h">Det ingen ser, men alle merker</h2>
            <p>Det som gjør at siden blir funnet og fungerer, også når ingen tenker over det.</p>
          </Rise>
          <Rise as="ul" className="kc-behind-list">
            {c.behind.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </Rise>
        </div>
      </section>

      <Link className="kc-next" href={`/referanser/${next.slug}`} style={{ "--nc": next.colour } as CSSProperties}>
        <span className="wrap kc-g">
          <span className="kc-next-side">Neste kunde</span>
          <span className="kc-next-main">
            <span className="kc-next-name">
              {next.name} <Arrow size={32} />
            </span>
            <span className="kc-next-what">{next.trade}</span>
            <span className="kc-next-img">
              <Image src={img(next.slug, "hero-desktop")} alt="" width={2400} height={1500} sizes="(max-width: 760px) 100vw, 60vw" />
            </span>
          </span>
        </span>
      </Link>

      <section className="kc-end" aria-labelledby="kc-end-h">
        <div className="wrap kc-g">
          <div />
          <Rise className="kc-end-main">
            <h2 id="kc-end-h">Skal vi lage deres?</h2>
            <p>Fortell hva bedriften trenger, så viser vi hvordan siden deres kan bli.</p>
            <Link className="btn" href="/#kontakt">
              Book en gratis prat <Arrow />
            </Link>
          </Rise>
        </div>
      </section>
    </div>
  );
}
