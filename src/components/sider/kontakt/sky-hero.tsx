"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { osloSky, skyScript, skyWords, nextOpening, pad, type OsloNow } from "@/lib/sider/oslo-sky";

interface SkyHeroProps {
  title: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
}

const ID = "kt-sky";

/**
 * The top of /kontakt: the painted fjord from the homepage, in the light that matches the real Oslo hour right now
 * (day, night, or the low warm light around sunrise and sunset), with the email address set as the page's monument.
 *
 * Server and first client render are the same: the day painting and no clock (also what a visitor without script
 * sees). A tiny inline script sets data-sky before first paint, so CSS loads only the matching painting and nothing
 * flashes; the attribute is excluded from hydration checks with suppressHydrationWarning. After mount the clock fills
 * in and re-checks every 20 seconds. Styles: sider/kontakt.css, .kt-sky.
 */
export function SkyHero({ title, email, emailHref, phone, phoneHref }: SkyHeroProps) {
  const [now, setNow] = useState<OsloNow | null>(null);

  useEffect(() => {
    const tick = () => setNow(osloSky(new Date()));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <section
      id={ID}
      className="kt-sky"
      data-sky={now ? now.sky : "dag"}
      data-evening={now?.evening ? "" : undefined}
      suppressHydrationWarning
      aria-labelledby="kt-h1"
    >
      <script dangerouslySetInnerHTML={{ __html: skyScript(ID) }} />
      <div className="kt-paint" role="img" aria-label="Malt norsk fjord i lyset som passer klokka i Oslo akkurat nå" />
      <div className="kt-sky-in">
        <div className="kt-top">
          <nav className="crumbs" aria-label="Brødsmuler">
            <ol>
              <li>
                <Link href="/">Hjem</Link>
              </li>
              <li aria-current="page">Kontakt</li>
            </ol>
          </nav>
          <h1 id="kt-h1">{title}</h1>
        </div>

        <div className="kt-mono">
          <a className="kt-mail" href={emailHref}>
            {email}
          </a>
          <div className="kt-mono-row">
            <a className="kt-tel" href={phoneHref}>
              {phone}
            </a>
            <a className="btn kt-btn" href="#skjema">
              Skriv en melding
            </a>
          </div>
        </div>

        <div className="kt-now" aria-live="off">
          <p className="kt-clock">
            <span className="kt-clock-place">Oslo</span>
            <span className="kt-clock-time">{now ? `${pad(now.hh)}:${pad(now.mm)}` : " "}</span>
          </p>
          <p className="kt-status">
            {now ? (
              <>
                {skyWords(now)}{" "}
                {now.open
                  ? "Telefonen er åpen nå, så ring gjerne."
                  : `Telefonen åpner ${nextOpening(now)}. E-post svarer vi på innen 24 timer.`}
              </>
            ) : (
              "Telefon hverdager 08–17. E-post svarer vi på innen 24 timer."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
