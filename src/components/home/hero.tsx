import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { HeroRull } from "@/components/home/hero-rull";

const LEDE = "Nettside, timebestilling, nettbutikk, AI‑chatbot, synlighet i Google og ChatGPT, annonsering, kundeportal og drift. Alt på ett sted.";

/**
 * Hero: the promise, one line naming what we build, one button, and Norwegian nature behind it. The photographs fill
 * the first screen and change on their own (HeroRull); the words sit on the dark sky over a neutral scrim. Styles in
 * a-klar-hero.css. The CC BY photographs are credited in the footer.
 */
export function Hero() {
  return (
    <section className="hero hf hf-over hf-rull" aria-labelledby="hero-h">
      <HeroRull />
      <div className="wrap hf-head">
        <h1 id="hero-h">
          Webbyrået som tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
        </h1>
        <div className="hf-side">
          <p className="hf-lede">{LEDE}</p>
          <div className="actions">
            <Link className="btn book" href="/#kontakt">
              Book en gratis prat
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
