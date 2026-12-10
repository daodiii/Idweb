import Link from "next/link";
import { NidusLogo } from "@/components/home/nidus-logo";
import { CookieSettingsButton } from "@/components/ui/cookie-settings-button";

export function HomeFooter() {
  return (
    <div className="ka">
      <footer className="foot">
        <div className="wrap">
          <div className="g-foot">
            <div>
              <Link href="/" className="brand" aria-label="Nidus, til forsiden">
                <NidusLogo ground="dark" />
              </Link>
              <p>Nettsider, kundeportaler og systemer for norske bedrifter.</p>
            </div>
            <div>
              <b>Tjenester</b>
              <Link href="/tjenester/nettside">Nettside</Link>
              <Link href="/tjenester/timebestilling">Timebestilling</Link>
              <Link href="/tjenester/nettbutikk">Nettbutikk</Link>
              <Link href="/tjenester/ai-chatbot">AI-chatbot</Link>
              <Link href="/tjenester/seo">SEO og AI-synlighet</Link>
              <Link href="/tjenester/annonsering">Annonsering</Link>
              <Link href="/tjenester/vedlikehold">Drift</Link>
              <Link href="/tjenester/kundeportal">Kundeportal</Link>
              <Link href="/webbyra-oslo">Webbyrå i Oslo</Link>
            </div>
            <div>
              <b>Nidus</b>
              <Link href="/om-oss">Om oss</Link>
              <Link href="/referanser">Kundecaser</Link>
              <Link href="/blogg">Artikler</Link>
              <Link href="/faq">Spørsmål og svar</Link>
              <Link href="/kontakt">Kontakt</Link>
            </div>
            <div>
              <b>Kontakt</b>
              <a href="mailto:hei@nidus.no">hei@nidus.no</a>
              <a href="tel:+4798406164">+47 984 06 164</a>
              <span>Oslo</span>
            </div>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} Nidus (tidligere IDweb) · Ilyas Solutions · Org.nr 837 228 972</span>
            <span>
              <Link href="/personvern">Personvern</Link>
              <Link href="/vilkar">Vilkår</Link>
              <CookieSettingsButton className="cookie-btn" />
            </span>
          </div>
          <p className="foot-credit">
            Bilder på forsiden er KI-redigert fra foto av{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Lofoten_-_Norway.jpg" rel="noopener">Bouke ten Cate</a> (
            <a href="https://creativecommons.org/licenses/by/4.0/deed.no" rel="license noopener">CC BY 4.0</a>),{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Norway_-_Fjord_light_(37810185651).jpg" rel="noopener">Thatcher Clay</a> (
            <a href="https://creativecommons.org/licenses/by/2.0/deed.no" rel="license noopener">CC BY 2.0</a>) og{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Lofoten,_Norway_(Unsplash).jpg" rel="noopener">Johannes Groll</a>, via Wikimedia Commons.
          </p>
        </div>
      </footer>
    </div>
  );
}
