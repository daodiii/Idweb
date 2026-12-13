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
            <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a>
            <a href="tel:+4741125458">+47 411 25 458</a>
          </p>
        </div>
      </div>
    </section>
  );
}
