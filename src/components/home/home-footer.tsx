import Link from "next/link";
import { BrandLogo } from "@/components/home/brand-logo";
import { CookieSettingsButton } from "@/components/ui/cookie-settings-button";

export function HomeFooter() {
  return (
    <div className="ka">
      <footer className="foot">
        <div className="wrap">
          <div className="g-foot">
            <div>
              <Link href="/" className="brand" aria-label="Ilyas Solutions, til forsiden">
                <BrandLogo ground="dark" />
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
              <b>Ilyas Solutions</b>
              <Link href="/om-oss">Om oss</Link>
              <Link href="/referanser">Kundecaser</Link>
              <Link href="/blogg">Artikler</Link>
              <Link href="/faq">Spørsmål og svar</Link>
              <Link href="/kontakt">Kontakt</Link>
            </div>
            <div>
              <b>Kontakt</b>
              <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a>
              <a href="tel:+4798406164">+47 984 06 164</a>
              <span>Oslo</span>
            </div>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} Ilyas Solutions (tidligere IDweb og Nidus) · Org.nr 837 228 972</span>
            <span>
              <Link href="/personvern">Personvern</Link>
              <Link href="/vilkar">Vilkår</Link>
              {/* the CC BY photographs on the homepage are credited on /vilkar#bilder */}
              <Link href="/vilkar#bilder">Bilder</Link>
              <CookieSettingsButton className="cookie-btn" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
