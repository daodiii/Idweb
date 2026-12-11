import Image from "next/image";
import Link from "next/link";
import { Marker } from "@/components/home/marker";

// The work section's pictures load eagerly (lazy loading left the last card blank), but with fetchPriority="low":
// React preloads every non-lazy <img> in <head> unless it is marked low, and those ten preloads competed with the
// hero picture, the page's LCP element.

/** A phone-shaped frame around a mobile screenshot. */
function Phone({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`wk-phone ${className}`}>
      <Image src={src} alt={alt} fill quality={90} loading="eager" fetchPriority="low" sizes="(max-width: 900px) 26vw, 12vw" />
    </div>
  );
}

/**
 * Selected work, right after the client logos, laid out like the reference: a stack of calm grey cards on the left,
 * each staging one client's site with the phone in front, and the text on the right, holding its place while the cards
 * scroll past. Only Ilyas Solutions's own designs are shown, and no card links to a client domain that still serves an older site.
 */
export function WorkSection() {
  return (
    <section className="wk" id="arbeid" aria-labelledby="wk-h">
      <div className="wrap wk-grid">
        <div className="wk-text">
          <h2 id="wk-h">
            Webbyrået som hjelper bedrifter, små og store, med å <Marker>lykkes</Marker> på nett.
          </h2>
          <p>
            Nettsider og systemer laget for hver enkelt bedrift, som er like gode på mobilen som på PC. Her er noen av
            dem.
          </p>
          <Link className="wk-link" href="/referanser">
            Se kundecasene
          </Link>
        </div>

        <ul className="wk-stack">
          <li>
            <figure>
              <div className="wk-card wk-trio">
                <Phone src="/images/arbeid/iqra-mobil-1-v2.webp" alt="Iqra Senter på mobil: «Dette tilbyr vi», med helgeskolen åpnet" className="wk-trio-1" />
                <Phone src="/images/arbeid/iqra-mobil-2-v2.webp" alt="Iqra Senter på mobil: «Hvilken dør er din?», med valgene for skoleplass, medlemskap og spørsmål" className="wk-trio-2" />
                <Phone src="/images/arbeid/iqra-mobil-3-v2.webp" alt="Iqra Senter på mobil: «Vi feirer sammen», med sommerskolen 2026" className="wk-trio-3" />
              </div>
              <figcaption>
                <b className="wk-name">Iqra Senter</b> <span className="wk-what">Lærings- og aktivitetssenter i Oslo</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-kong">
                <div className="wk-desk">
                  <Image src="/images/arbeid/kongsvinger-hero-hd.webp" alt="Forsiden til Kongsvinger Tannhelse på PC: «Kongsvinger Tannhelse», med behandlingsrommet og det tegnede landskapet langs Glomma" fill quality={90} loading="eager" fetchPriority="low" sizes="(max-width: 900px) 70vw, 38vw" />
                </div>
                <Phone src="/images/arbeid/kongsvinger-mobil-tegning.webp" alt="Kongsvinger Tannhelse på mobil: «Alltid pasienten i fokus», over tegningen av Kongsvinger festning og byen" className="wk-kong-p" />
              </div>
              <figcaption>
                <b className="wk-name">Kongsvinger Tannhelse</b> <span className="wk-what">Tannlege i Kongsvinger</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-mk">
                <div className="wk-desk">
                  {/* cropped close around the headline so the outlined «som prioriterer» stays legible at card size */}
                  <Image src="/images/arbeid/mk-auto-desktop-hd.webp" alt="MK Auto sin forside på PC: «Bruktbilforhandleren som prioriterer kunden»" fill quality={90} loading="eager" fetchPriority="low" sizes="(max-width: 900px) 70vw, 38vw" />
                </div>
                <Phone src="/images/arbeid/mk-auto-mobil-hd-v2.webp" alt="Samme forside på mobil" className="wk-mk-p" />
              </div>
              <figcaption>
                <b className="wk-name">MK Auto</b> <span className="wk-what">Bruktbilforhandler i Oslo</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-ringebu">
                <div className="wk-desk">
                  <Image src="/images/arbeid/ringebu-desktop-hd.webp" alt="Forsiden til Ringebu Tannlegesenter på PC: «Hos oss er du i trygge hender», med bilder fra klinikken" fill quality={90} loading="eager" fetchPriority="low" sizes="(max-width: 900px) 70vw, 38vw" />
                </div>
                <Phone src="/images/arbeid/ringebu-mobil-v2.webp" alt="Forsiden til Ringebu Tannlegesenter på mobil: «Har du noen av disse plagene?» med symptomene som mapper" className="wk-ringebu-p" />
              </div>
              <figcaption>
                <b className="wk-name">Ringebu Tannlegesenter</b> <span className="wk-what">Tannlegesenter i Ringebu</span>
              </figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
