import Image from "next/image";
import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { HeroScrollOpen } from "@/components/home/hero-scroll-open";
import { HeroDognet } from "@/components/home/hero-dognet";
import { HeroFilm } from "@/components/home/hero-film";
import { HeroTriptyk } from "@/components/home/hero-triptyk";
import { HeroRull } from "@/components/home/hero-rull";

/** The nature photographs the hero can carry (public/images/hero/natur). CC BY ones are credited in the footer. */
export const HERO_PHOTOS = {
  "forste-lys": { src: "/images/hero/natur/forste-lys.jpg", position: "62% 70%" },
  nordlys: { src: "/images/hero/natur/nordlys.jpg", position: "50% 40%" },
  fjordlys: { src: "/images/hero/natur/fjordlys.jpg", position: "50% 55%" },
} as const;
export type HeroPhoto = keyof typeof HERO_PHOTOS;
export const HERO_LAYOUTS = ["panorama", "over", "ordene", "dognet", "film", "triptyk", "rull", "skyv", "vindu"] as const;
export type HeroLayout = (typeof HERO_LAYOUTS)[number];

const LEDE = "Nettside, timebestilling, nettbutikk, AI‑chatbot, synlighet i Google og ChatGPT, kundeportal og drift. Alt fra ett webbyrå.";

function Book() {
  return (
    <div className="actions">
      <Link className="btn book" href="/#kontakt">
        Book en gratis prat
      </Link>
    </div>
  );
}

function Photo({ photo, className = "hf-pic" }: { photo: HeroPhoto; className?: string }) {
  const p = HERO_PHOTOS[photo];
  return (
    <div className={className} aria-hidden="true">
      <Image src={p.src} alt="" fill sizes="100vw" priority fetchPriority="high" quality={82} style={{ objectPosition: p.position }} />
    </div>
  );
}

/**
 * Hero: the promise, one line naming what we build, one button, and nature as the picture. Five layouts while the owner
 * compares them (styles in a-klar-hero.css):
 * «panorama»: words on the paper ground, the photograph edge to edge below.
 * «over»: the photograph fills the first screen; the words sit on its dark sky.
 * «ordene»: «en ny digital tid» set huge with the photograph inside the letters; scrolling opens the photograph out of
 *   them until it fills the screen (HeroScrollOpen).
 * «dognet»: the sky follows the time of day in Norway (morning, day, night), and the visitor can switch it (HeroDognet).
 * «film»: a northern-lights timelapse opens like a cinema screen behind the words (HeroFilm).
 * «triptyk»: three photographs side by side, one per group of services; they take turns standing open (HeroTriptyk).
 * «rull», «skyv», «vindu»: one photograph on the first screen; scrolling brings in the next two over it, as a curtain from
 *   below, a strip widening from the right edge, or a framed window growing to full screen (HeroRull).
 */
export function Hero({ layout = "panorama", photo = "forste-lys", tid }: { layout?: HeroLayout; photo?: HeroPhoto; tid?: string }) {
  if (layout === "ordene") {
    const p = HERO_PHOTOS[photo];
    return (
      <section className="hero hf hf-ordene" aria-labelledby="hero-h">
        <div className="hfo-stage">
          <Photo photo={photo} />
          <div className="wrap hfo-in">
            <h1 id="hero-h">
              <span className="hfo-pre">Vi tar bedriften deres inn i</span>{" "}
              <span className="hfo-big" style={{ backgroundImage: `url(${p.src})`, backgroundPosition: p.position }}>
                en ny digital tid.
              </span>
            </h1>
            <div className="hf-side">
              <p className="hf-lede">{LEDE}</p>
              <Book />
            </div>
          </div>
        </div>
        <HeroScrollOpen />
      </section>
    );
  }

  if (layout === "dognet") {
    return (
      <section className="hero hf hf-over hf-dognet" aria-labelledby="hero-h">
        <HeroDognet initial={tid} />
        <div className="wrap hf-head">
          <h1 id="hero-h">
            Vi tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
          </h1>
          <div className="hf-side">
            <p className="hf-lede">{LEDE}</p>
            <Book />
          </div>
        </div>
      </section>
    );
  }

  if (layout === "rull" || layout === "skyv" || layout === "vindu") {
    return (
      <section className={`hero hf hf-over hf-rull hf-rull-${layout}`} aria-labelledby="hero-h">
        <div className="hfr-stage">
          <HeroRull mode={layout} />
          <div className="wrap hf-head">
            <h1 id="hero-h">
              Vi tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
            </h1>
            <div className="hf-side">
              <p className="hf-lede">{LEDE}</p>
              <Book />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (layout === "triptyk") {
    return (
      <section className="hero hf hf-over hf-triptyk" aria-labelledby="hero-h">
        <HeroTriptyk />
        <div className="wrap hf-head">
          <h1 id="hero-h">
            Vi tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
          </h1>
          <div className="hf-side">
            <p className="hf-lede">{LEDE}</p>
            <Book />
          </div>
        </div>
      </section>
    );
  }

  if (layout === "film") {
    return (
      <section className="hero hf hf-over hf-film" aria-labelledby="hero-h">
        <HeroFilm />
        <div className="wrap hf-head">
          <h1 id="hero-h">
            Klar for en ny <Marker>digital</Marker> tid.
          </h1>
          <div className="hf-side">
            <p className="hf-lede">{LEDE}</p>
            <Book />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`hero hf hf-${layout}`} aria-labelledby="hero-h">
      <Photo photo={photo} />
      <div className="wrap hf-head">
        <h1 id="hero-h">
          Vi tar bedriften deres inn i en ny <Marker>digital</Marker> tid.
        </h1>
        <div className="hf-side">
          <p className="hf-lede">{LEDE}</p>
          <Book />
        </div>
      </div>
    </section>
  );
}
