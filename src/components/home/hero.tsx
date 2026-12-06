import Image from "next/image";
import Link from "next/link";
import { Marker } from "@/components/home/marker";

/** The nature photographs the hero can carry (public/images/hero/natur). CC BY ones are credited in the footer. */
export const HERO_PHOTOS = {
  "forste-lys": { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%" },
  nordlys: { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%" },
  fjordlys: { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%" },
} as const;
export type HeroPhoto = keyof typeof HERO_PHOTOS;
export type HeroLayout = "panorama" | "over";

/**
 * Hero: the promise, one line naming what we build, one button, and one large nature photograph.
 * «panorama»: the words sit on the paper ground and the photograph runs edge to edge below them.
 * «over»: the photograph fills the first screen under the header and the words sit on its dark sky.
 * Styles: a-klar-hero.css. The photograph is decorative (alt=""); the message is in the heading.
 */
export function Hero({ layout = "panorama", photo = "forste-lys" }: { layout?: HeroLayout; photo?: HeroPhoto }) {
  const p = HERO_PHOTOS[photo];
  return (
    <section className={`hero hf hf-${layout}`} aria-labelledby="hero-h">
      <div className="hf-pic" aria-hidden="true">
        <Image src={p.src} alt="" fill sizes="100vw" priority fetchPriority="high" quality={82} style={{ objectPosition: p.position }} />
      </div>
      <div className="wrap hf-head">
        <h1 id="hero-h">
          Vi tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
        </h1>
        <div className="hf-side">
          <p className="hf-lede">
            Nettside, timebestilling, nettbutikk, AI‑chatbot, synlighet i Google og ChatGPT, kundeportal og drift. Alt fra ett
            webbyrå.
          </p>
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
