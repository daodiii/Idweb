import Link from "next/link";
import { Arrow } from "@/components/home/arrow";

/** The journal's closing note: a navy band set like the last page of a magazine, with the same three ways to reach us as the shared CtaCard. */
export function JournalCta({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="jr-cta" aria-labelledby="jr-cta-h">
      <div className="wrap jr-cta-g">
        <h2 id="jr-cta-h">{title}</h2>
        <div className="jr-cta-side">
          <p>{text}</p>
          <Link href="/kontakt" className="jr-cta-btn">
            {button} <Arrow />
          </Link>
          <p className="jr-cta-reach">
            <a href="mailto:hei@ilyassolutions.no">hei@ilyassolutions.no</a>
            <a href="tel:+4798406164">+47 984 06 164</a>
          </p>
        </div>
      </div>
    </section>
  );
}
