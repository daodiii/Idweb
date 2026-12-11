import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/home/arrow";
import { SERVICES } from "@/components/tjenester/oversikt-content";
import { FIELD } from "@/components/sider/tjenester/fields";
import { IndexArt } from "@/components/sider/tjenester/index-art";

/**
 * All eight services at once, each on its own colour field with its own working interface. The website gets the wide tile;
 * every tile is one link to the service's page.
 */
export function ServiceBento() {
  return (
    <ul className="sb">
      {SERVICES.map((s) => (
        <li key={s.slug} className={`sb-${s.slug}`} style={{ "--f": FIELD[s.slug].bg, "--fi": FIELD[s.slug].ink } as CSSProperties}>
          <Link href={s.href}>
            <span className="sb-text">
              <b>{s.name}</b>
              <span>{s.line}</span>
            </span>
            <span className="sb-art" aria-hidden="true">
              <IndexArt slug={s.slug} />
            </span>
            <span className="sb-go" aria-hidden="true">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
