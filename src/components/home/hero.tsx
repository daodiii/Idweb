import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { HeroTegnet } from "@/components/home/hero-tegnet";
import { LogoTicker } from "@/components/home/logo-ticker";

const LEDE = "Nettsider, systemer og markedsføring for norske bedrifter.";

/**
 * Hero «Skyv»: the promise, one line naming what we build and two buttons, centred over one painted Norwegian fjord whose
 * light changes on its own, day, northern lights, dawn (HeroTegnet), with the client logos sliding along the foot of
 * the picture. It is about 80 % of a screen tall, so the next section shows before any scrolling; the hero stands still
 * while the rest of the page (.hk-over in page.tsx) slides up over it. Styles in a-klar-hero.css,
 * a-klar-hero-kompakt.css and a-klar-hero-tegnet.css.
 */
export function Hero() {
  return (
    <section className="hero hf hf-over hk-d" aria-labelledby="hero-h">
      <HeroTegnet />
      <div className="hk-dim" aria-hidden="true" />
      <div className="wrap hk-d-in">
        <h1 id="hero-h">
          Webbyrået som bygger <Marker>skreddersydde</Marker> nettsider for bedriften deres.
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
