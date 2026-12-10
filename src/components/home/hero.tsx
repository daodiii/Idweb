import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { HeroRull } from "@/components/home/hero-rull";
import { LogoTicker } from "@/components/home/logo-ticker";

const LEDE = "Nettsider, systemer og markedsføring for norske bedrifter.";

/** MOCKUP SWITCH (feat/hero-kompakt): /?hero=a|b|c|d shows one of the compact heroes; without it, today's hero. */
export type HeroVariant = "dagens" | "a" | "b" | "c" | "d";

function Overskrift() {
  return (
    <h1 id="hero-h">
      Webbyrået som tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
    </h1>
  );
}

function Book() {
  return (
    <Link className="btn book" href="/#kontakt">
      Book en gratis prat
    </Link>
  );
}

/**
 * Hero: the promise, one line naming what we build, one button, and Norwegian nature behind it. The photographs change
 * on their own (HeroRull). Styles in a-klar-hero.css (today's hero) and a-klar-hero-kompakt.css (the compact mockups).
 * The CC BY photographs are credited on /vilkar#bilder.
 */
export function Hero({ variant = "dagens" }: { variant?: HeroVariant }) {
  if (variant === "a") {
    // A «Ramme»: the photographs in a framed window on the paper, the words inside its lower edge
    return (
      <section className="hero hf hk hk-a" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hk-frame">
            <HeroRull />
            <div className="hk-in">
              <Overskrift />
              <div className="hk-row">
                <p className="hf-lede">{LEDE}</p>
                <div className="actions">
                  <Book />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (variant === "b") {
    // B «Panorama»: the words on the paper in green, the photographs as a wide band under them
    return (
      <section className="hero hf hk hk-b" aria-labelledby="hero-h">
        <div className="wrap hk-b-top">
          <Overskrift />
          <div className="hk-row">
            <p className="hf-lede">{LEDE}</p>
            <div className="actions">
              <Book />
            </div>
          </div>
        </div>
        <div className="hk-band">
          <HeroRull />
        </div>
      </section>
    );
  }
  if (variant === "c") {
    // C «Kundene i bildet»: today's hero made shorter, with the client logos sliding along the foot of the photographs
    return (
      <section className="hero hf hf-over hk hk-c" aria-labelledby="hero-h">
        <HeroRull />
        <div className="wrap hf-head">
          <Overskrift />
          <div className="hf-side">
            <p className="hf-lede">{LEDE}</p>
            <div className="actions">
              <Book />
            </div>
          </div>
        </div>
        <div className="hk-c-logos">
          <LogoTicker lys />
        </div>
      </section>
    );
  }
  if (variant === "d") {
    // D «Skyv»: 80 % of today's height, the words and two buttons centred, the client logos along the foot of the
    // photographs (as C); the hero stands still while the page slides up over it (.hk-over in page.tsx)
    return (
      <section className="hero hf hf-over hk hk-d" aria-labelledby="hero-h">
        <HeroRull />
        <div className="hk-dim" aria-hidden="true" />
        <div className="wrap hk-d-in">
          <Overskrift />
          <p className="hf-lede">{LEDE}</p>
          <div className="actions">
            <Book />
            <Link className="btn hk-sek" href="/#arbeid">
              Se arbeidet vårt
            </Link>
          </div>
        </div>
        <div className="hk-c-logos">
          <LogoTicker lys />
        </div>
      </section>
    );
  }
  return (
    <section className="hero hf hf-over hf-rull" aria-labelledby="hero-h">
      <HeroRull />
      <div className="wrap hf-head">
        <Overskrift />
        <div className="hf-side">
          <p className="hf-lede">{LEDE}</p>
          <div className="actions">
            <Book />
          </div>
        </div>
      </div>
    </section>
  );
}
