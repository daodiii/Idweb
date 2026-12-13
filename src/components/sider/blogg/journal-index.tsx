"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/home/arrow";

export interface JournalEntry {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  date: string;
  dateLabel: string;
  cover: string;
  bg: string;
  ink: string;
}

/** «om seo» reads wrong; keep acronyms as written and lower the rest for use mid-sentence. */
function inSentence(t: string) {
  return t === t.toLocaleUpperCase("nb-NO") ? t : t.toLocaleLowerCase("nb-NO");
}

/**
 * The journal: the newest article as one big spread on its own cover colour, then every other article as a typographic
 * line (date, title, topic and reading time) that fills with its colour under the pointer. The topic row filters both;
 * everything is in the HTML from the server, filtering only sets `hidden`.
 */
export function JournalIndex({ entries, topics }: { entries: JournalEntry[]; topics: { name: string; count: number }[] }) {
  const [topic, setTopic] = useState<string | null>(null);
  const [lead, ...rest] = entries;
  const shown = (e: JournalEntry) => !topic || e.category === topic;
  const count = entries.filter(shown).length;

  return (
    <>
      <div className="wrap jr-topics" role="group" aria-label="Velg tema">
        <button type="button" aria-pressed={!topic} onClick={() => setTopic(null)}>
          Alle <span>{entries.length}</span>
        </button>
        {topics.map((t) => (
          <button key={t.name} type="button" aria-pressed={topic === t.name} onClick={() => setTopic(topic === t.name ? null : t.name)}>
            {t.name} <span>{t.count}</span>
          </button>
        ))}
        <p className="jr-status" aria-live="polite">
          {topic ? `${count} ${count === 1 ? "artikkel" : "artikler"} om ${inSentence(topic)}` : ""}
        </p>
      </div>

      {lead && (
        <section className="wrap jr-lead-w" aria-label="Nyeste artikkel" hidden={!shown(lead)}>
          <Link href={`/blogg/${lead.slug}`} className="jr-lead" style={{ "--jr-bg": lead.bg, "--jr-ink": lead.ink } as React.CSSProperties}>
            <span className="jr-lead-pic">
              <Image src={lead.cover} alt="" fill sizes="(max-width: 900px) 100vw, 640px" priority />
            </span>
            <span className="jr-lead-text">
              <h2>{lead.title}</h2>
              <span className="jr-ex">{lead.excerpt}</span>
              <span className="jr-lead-foot">
                <span className="jr-meta">
                  <time dateTime={lead.date}>{lead.dateLabel}</time> · {lead.category} · {lead.readingTime}
                </span>
                <span className="jr-more">
                  Les artikkel <Arrow />
                </span>
              </span>
            </span>
          </Link>
        </section>
      )}

      <section className="wrap jr-list-w" aria-labelledby="jr-alle-h">
        <h2 id="jr-alle-h" className="jr-list-h">
          {topic ? `Alt om ${inSentence(topic)}` : "Alle artiklene, nyeste først"}
        </h2>
        <ul className="jr-list">
          {rest.map((e) => (
            <li key={e.slug} hidden={!shown(e)}>
              <Link href={`/blogg/${e.slug}`} className="jr-row" style={{ "--jr-bg": e.bg, "--jr-ink": e.ink } as React.CSSProperties}>
                <time dateTime={e.date}>{e.dateLabel}</time>
                <span className="jr-row-t">
                  <h3>{e.title}</h3>
                  <span className="jr-ex">{e.excerpt}</span>
                </span>
                <span className="jr-row-m">
                  <span className="jr-dot" aria-hidden="true" />
                  {e.category} · {e.readingTime}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
