import { LegalToc } from "./legal-toc";

export interface LegalSection {
  num: string;
  id?: string;
  heading: string;
  body: React.ReactNode;
}

/** «Priser og betaling» → «priser-og-betaling»; an id a section already has is kept. */
function slug(s: string) {
  return (
    s
      .toLocaleLowerCase("nb-NO")
      .replace(/æ/g, "ae")
      .replace(/ø/g, "o")
      .replace(/å/g, "a")
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_]+/g, "-") || "del"
  );
}

/**
 * A legal text set for reading: the clauses in a comfortable measure beside a sticky table of contents that marks the
 * clause being read. The wording comes from the page unchanged; each clause gets an id (its own, or one from its
 * heading) so it can be linked to.
 */
export function LegalDoc({ sections }: { sections: readonly LegalSection[] }) {
  const items = sections.map((s) => ({ ...s, anchor: s.id ?? slug(s.heading) }));
  return (
    <div className="wrap lg-grid">
      <LegalToc items={items.map((s) => ({ id: s.anchor, num: s.num, label: s.heading }))} />
      <div className="prose terms lg-body">
        {items.map((s) => (
          <section key={s.num} id={s.anchor}>
            <h2>
              <span className="n" aria-hidden="true">
                {s.num}
              </span>
              {s.heading}
            </h2>
            {s.body}
          </section>
        ))}
      </div>
    </div>
  );
}
