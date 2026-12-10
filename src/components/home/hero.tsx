import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { HeroRull } from "@/components/home/hero-rull";
import { LogoTicker } from "@/components/home/logo-ticker";

const LEDE = "Nettsider, systemer og markedsføring for norske bedrifter.";

/**
 * Hero «Skyv»: the promise, one line naming what we build and two buttons, centred over Norwegian nature photographs
 * that change on their own (HeroRull), with the client logos sliding along the foot of the photographs. It is about
 * 80 % of a screen tall, so the next section shows before any scrolling; the hero stands still while the rest of the
 * page (.hk-over in page.tsx) slides up over it. Styles in a-klar-hero.css and a-klar-hero-kompakt.css. The CC BY
 * photographs are credited on /vilkar#bilder.
 */
export function Hero() {
  return (
    <section className="hero hf hf-over hk-d" aria-labelledby="hero-h">
      <HeroRull />
      <div className="hk-dim" aria-hidden="true" />
      <div className="wrap hk-d-in">
        <h1 id="hero-h">
          Webbyrået som tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
        </h1>
        <p className="hf-lede">{LEDE}</p>
        <div className="actions">
          <Link className="btn book" href="/#kontakt">
            Book en gratis prat
          </Link>
          <Link className="btn hk-sek" href="/tjenester">
            Våre tjenester
          </Link>
        </div>
      </div>
      <div className="hk-logos">
        <LogoTicker lys />
      </div>
    </section>
  );
}
