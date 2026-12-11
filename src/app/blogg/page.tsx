import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { SEO } from "@/lib/content/seo";
import { BLOG_POSTS } from "@/lib/content/blog";
import { coverFor } from "@/lib/content/blog/covers";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { JournalIndex, type JournalEntry } from "@/components/sider/blogg/journal-index";
import { JournalCta } from "@/components/sider/blogg/journal-cta";
import { coverColour, formatDate, topics } from "@/components/sider/blogg/journal";
import "@/styles/sider/blogg.css";

export const metadata: Metadata = pageMetadata({ title: SEO.blog.title, description: SEO.blog.description, path: "/blogg" });

const CRUMBS = [
  { name: "Hjem", href: "/" },
  { name: "Blogg", href: "/blogg" },
];

/** /blogg: an editorial journal. One headline sentence, the topic row, the newest article as a spread, then the rest as a typographic list. */
export default function BloggPage() {
  // The blog is hidden while it has no posts; it comes back by itself when the first one is published.
  if (BLOG_POSTS.length === 0) redirect("/");
  const entries: JournalEntry[] = BLOG_POSTS.map((p, i) => {
    const c = coverColour(p);
    return {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category,
      readingTime: p.readingTime,
      date: p.publishedDate,
      dateLabel: formatDate(p.publishedDate),
      cover: i === 0 ? coverFor(p.slug, 1600, p.coverPhoto) : "",
      bg: c.bg,
      ink: c.ink,
    };
  });

  return (
    <div className="ka pg-blogg">
      <BreadcrumbJsonLd items={CRUMBS} />

      <header className="wrap jr-head">
        <nav className="crumbs" aria-label="Brødsmuler">
          <ol>
            <li>
              <Link href="/">Hjem</Link>
            </li>
            <li aria-current="page">Blogg</li>
          </ol>
        </nav>
        <h1>
          <span>Bloggen.</span> Artikler om nettsider som selger.
        </h1>
        <p className="jr-lede">
          Skrevet for norske bedrifter. Guider og analyser om SEO, design, konvertering og digital markedsføring. Ingen
          jargong, bare ting du kan ta i bruk neste uke. <b>{BLOG_POSTS.length} artikler · oppdateres jevnlig</b>
        </p>
      </header>

      <JournalIndex entries={entries} topics={topics(BLOG_POSTS)} />

      <JournalCta
        title="Vil du ha en nettside som gir resultater?"
        text="Vi hjelper norske bedrifter med å lykkes på nett. Bestill en uforpliktende samtale, så ser vi på hva som funker for deg."
        button="Kontakt oss"
      />
    </div>
  );
}
