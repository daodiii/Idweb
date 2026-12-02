import Link from "next/link";
import { BookLink } from "@/components/home/book-link";
import { IdwebMark } from "@/components/home/idweb-mark";
import { IdwebWordmark } from "@/components/home/idweb-wordmark";
import { MenuButton } from "@/components/home/menu-button";
import { LINKS } from "@/lib/home/nav-links";
import { HeaderAutohide } from "@/components/home/header-autohide";
import { CurrentLink } from "@/components/home/current-link";
import "@/styles/header-menu.css";

/**
 * Sticky header: the links fold away below 820 px; the hamburger opens the site menu (site-menu.tsx) on every screen size. On the calm homepage it slides away while scrolling down and
 * returns on the way up (HeaderAutohide); on other pages it stays in place.
 */
export function HomeHeader() {
  return (
    <div className="ka hdr">
      <a href="#main-content" className="skip">
        Hopp til innholdet
      </a>
      <header className="top">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="IDweb, til forsiden">
            <IdwebMark className="logo-mark" eager />
            <IdwebWordmark />
          </Link>
          <nav className="navlinks" aria-label="Hovedmeny">
            {LINKS.map((l) =>
              l.children ? (
                <div key={l.href} className="hasmenu">
                  <CurrentLink href={l.href} match="/tjenester">{l.label}</CurrentLink>
                  <div className="dropdown">
                    {/* the descriptions and the contact card show only in the homepage's wide menu (header-menu.css) */}
                    {l.children.map((c) => (
                      <CurrentLink key={c.href} href={c.href}>
                        <span className="dd-t">{c.label}</span>
                        {c.text && <small className="dd-d">{c.text}</small>}
                      </CurrentLink>
                    ))}
                    <BookLink className="dd-cta">
                      <b>Usikker på hva dere trenger?</b>
                      <span>Book en gratis prat</span>
                    </BookLink>
                  </div>
                </div>
              ) : (
                <CurrentLink key={l.href} href={l.href}>
                  {l.label}
                </CurrentLink>
              ),
            )}
          </nav>
          <div className="top-end">
            <BookLink className="btn dark book">
              Book en gratis prat
            </BookLink>
            <MenuButton />
          </div>
        </div>
      </header>
      <HeaderAutohide />
    </div>
  );
}
