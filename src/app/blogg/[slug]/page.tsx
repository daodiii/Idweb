import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getBlogPost, getAllSlugs, BLOG_POSTS } from "@/lib/content/blog";
import { coverFor } from "@/lib/content/blog/covers";
import { BlogPostJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Arrow } from "@/components/home/arrow";
import { ArticleProgress } from "@/components/sider/blogg/article-progress";
import { JournalCta } from "@/components/sider/blogg/journal-cta";
import { coverColour, formatDate, headingIds, pullQuote } from "@/components/sider/blogg/journal";
import "@/styles/sider/blogg.css";

// Map blog category → most relevant service pages.
// Each link uses keyword-rich anchor text so Google can pick up the topic.
const RELATED_SERVICES: Record<string, { href: string; label: string }[]> = {
  SEO: [
    { href: "/tjenester/seo", label: "SEO-optimalisering for norske bedrifter" },
    { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
  ],
  Nettbutikk: [
    { href: "/tjenester/nettbutikk", label: "Nettbutikk-utvikling med trygg betaling" },
    { href: "/tjenester/nettside", label: "Skreddersydd nettside" },
  ],
  Design: [
    { href: "/tjenester/nettside", label: "Skreddersydd nettside" },
    { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
  ],
  Teknologi: [
    { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
    { href: "/tjenester/vedlikehold", label: "Drift og vedlikehold" },
  ],
  Priser: [
    { href: "/tjenester", label: "Se tjenestene" },
    { href: "/tjenester/nettside", label: "Skreddersydd nettside" },
  ],
  Tips: [
    { href: "/tjenester/seo", label: "SEO-optimalisering" },
    { href: "/tjenester/nettside", label: "Skreddersydd nettside" },
  ],
  Markedsføring: [
    { href: "/tjenester/seo", label: "SEO-optimalisering" },
    { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
  ],
  Verktøy: [
    { href: "/tjenester/seo", label: "SEO-optimalisering" },
    { href: "/tjenester/vedlikehold", label: "Drift og vedlikehold" },
  ],
};

const DEFAULT_RELATED = [
  { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
  { href: "/tjenester/nettside", label: "Skreddersydd nettside" },
];

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.metaDescription,
    path: `/blogg/${slug}`,
    type: "article",
    publishedTime: post.publishedDate,
  });
}

/**
 * An article as a long-read: the title and lede in a wide head, the cover on the article's own colour, then the text in
 * a reading measure beside a sticky table of contents (when the article has three or more headings), one pull quote
 * lifted from its own middle, the reading line along the top, and the way on: services, more on the topic, contact.
 * The body keeps the `.prose` class and the section markup of the old template so article blocks from other branches
 * (tips, tables, code) slot in unchanged.
 */
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, 3);
  const services = RELATED_SERVICES[post.category] ?? DEFAULT_RELATED;
  const colour = coverColour(post);
  const ids = headingIds(post.sections);
  const toc = post.sections.flatMap((s, i) => (s.heading && ids[i] ? [{ id: ids[i]!, label: s.heading }] : []));
  const hasToc = toc.length >= 3;
  const quote = pullQuote(post.sections);

  return (
    <div className="ka pg-artikkel" style={{ "--jr-bg": colour.bg, "--jr-ink": colour.ink } as React.CSSProperties}>
      <BlogPostJsonLd
        title={post.title}
        description={post.metaDescription}
        slug={post.slug}
        publishedDate={post.publishedDate}
        category={post.category}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Blogg", href: "/blogg" },
          { name: post.title, href: `/blogg/${post.slug}` },
        ]}
      />
      <ArticleProgress />

      <header className="wrap ar-head">
        <nav className="crumbs" aria-label="Brødsmuler">
          <ol>
            <li>
              <Link href="/">Hjem</Link>
            </li>
            <li>
              <Link href="/blogg">Blogg</Link>
            </li>
          </ol>
        </nav>
        <h1>{post.title}</h1>
        <div className="ar-head-foot">
          <p className="ar-lede">{post.excerpt}</p>
          <p className="ar-meta">
            <span className="jr-dot" aria-hidden="true" />
            <b>{post.category}</b>
            <span>{post.readingTime} lesetid</span>
            <time dateTime={post.publishedDate}>{formatDate(post.publishedDate)}</time>
          </p>
        </div>
      </header>

      <div className="wrap">
        <div className="ar-cover">
          <span className="ar-cover-pic">
            <Image src={coverFor(post.slug, 1600, post.coverPhoto)} alt={post.title} fill sizes="(max-width: 1200px) 92vw, 1040px" priority />
          </span>
        </div>
      </div>

      <div className={`wrap ar-grid${hasToc ? "" : " ar-solo"}`}>
        {hasToc && (
          <nav className="ar-toc" aria-label="Innhold i artikkelen">
            {/* open by default; ArticleProgress folds it on narrow screens, where it would push the text a screen down */}
            <details open>
              <summary>
                I denne artikkelen <span>{toc.length} deler</span>
              </summary>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </details>
          </nav>
        )}

        <article className="prose ar-body">
          {post.sections.map((section, i) => (
            <section key={i}>
              {section.heading && <h2 id={ids[i]}>{section.heading}</h2>}
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
              {section.listItems && (
                <ul>
                  {section.listItems.map((item, k) => (
                    <li key={k}>{item}</li>
                  ))}
                </ul>
              )}
              {quote && quote.after === i && (
                // the sentence is from the section before this one; the quote repeats it for the eye only
                <blockquote className="ar-quote" aria-hidden="true">
                  <p>{quote.text}</p>
                </blockquote>
              )}
            </section>
          ))}
          {post.sources && post.sources.length > 0 && (
            <section className="ar-sources">
              <h2>Kilder</h2>
              <ul>
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener">
                      {source.title}
                    </a>{" "}
                    ({source.publisher})
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="ar-end">
            <span className="jr-dot" aria-hidden="true" />
            Publisert {formatDate(post.publishedDate)} under {post.category}.{" "}
            <Link href="/blogg">Flere artikler</Link>
          </p>
        </article>
      </div>

      <section className="wrap ar-next" aria-labelledby="relaterte-h">
        <h2 id="relaterte-h">Relaterte tjenester</h2>
        <ul className="ar-svc">
          {services.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>
                {link.label} <Arrow size={22} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="wrap jr-list-w ar-more" aria-labelledby="videre-h">
          <div className="ar-more-h">
            <h2 id="videre-h" className="jr-list-h">
              Mer fra samme tema.
            </h2>
            <Link href="/blogg">
              Se alle artikler <Arrow />
            </Link>
          </div>
          <ul className="jr-list">
            {related.map((p) => {
              const c = coverColour(p);
              return (
                <li key={p.slug}>
                  <Link href={`/blogg/${p.slug}`} className="jr-row" style={{ "--jr-bg": c.bg, "--jr-ink": c.ink } as React.CSSProperties}>
                    <time dateTime={p.publishedDate}>{formatDate(p.publishedDate)}</time>
                    <span className="jr-row-t">
                      <h3>{p.title}</h3>
                      <span className="jr-ex">{p.excerpt}</span>
                    </span>
                    <span className="jr-row-m">
                      <span className="jr-dot" aria-hidden="true" />
                      {p.category} · {p.readingTime}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <JournalCta
        title="Liker du det du leser? Snakk med oss om ditt prosjekt."
        text="Vi tar en uforpliktende prat om hva som funker for din bedrift — uten salgsspråk og uten forpliktelser."
        button="Kontakt oss"
      />
    </div>
  );
}
