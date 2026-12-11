import Link from "next/link";
import { CaseFilm } from "@/components/home/case-film";
import { Marker } from "@/components/home/marker";

/**
 * Selected work, right after the client logos, laid out like the reference: a stack of calm grey cards on the left,
 * each playing a short silent film of one client's site (logo, the site on PC and mobile, close-ups, logo again), and the text on the right, holding its place while the cards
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
                <CaseFilm src="/videos/caser/iqra.mp4" poster="/videos/caser/iqra-poster.webp" label="Film fra Iqra Senter: siden «Bli medlem» på PC og mobil, med «Hvilken dør er din?», og datoene for sommerskolen" />
              </div>
              <figcaption>
                <b className="wk-name">Iqra Senter</b> <span className="wk-what">Lærings- og aktivitetssenter i Oslo</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-kong">
                <CaseFilm src="/videos/caser/kongsvinger.mp4" poster="/videos/caser/kongsvinger-poster.webp" label="Film fra Kongsvinger Tannhelse: forsiden på PC, det tegnede landskapet langs Glomma, mobilversjonen, behandlingene og kontaktskjemaet som postkort" />
              </div>
              <figcaption>
                <b className="wk-name">Kongsvinger Tannhelse</b> <span className="wk-what">Tannlege i Kongsvinger</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-mk">
                <CaseFilm src="/videos/caser/mk-auto.mp4" poster="/videos/caser/mk-auto-poster.webp" label="Film fra MK Auto: overskriften «som prioriterer» fylles inn, bilene på lager ruller forbi, og bilsøket på mobil" />
              </div>
              <figcaption>
                <b className="wk-name">MK Auto</b> <span className="wk-what">Bruktbilforhandler i Oslo</span>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div className="wk-card wk-ringebu">
                <CaseFilm src="/videos/caser/ringebu.mp4" poster="/videos/caser/ringebu-poster.webp" label="Film fra Ringebu Tannlegesenter: behandlingene åpnes kolonne for kolonne, symptomboken blas gjennom, og timebestillingen på mobil" />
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
