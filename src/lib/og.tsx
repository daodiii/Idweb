import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export interface OgCard {
  /** Small line above the title: the page or category. */
  kicker: string;
  /** The page's own headline, set large. */
  title: string;
}

/** Schibsted Grotesk, the site's own face (SIL OFL, see og-fonts/OFL-schibsted-grotesk.txt), as woff: Satori cannot read woff2. */
const fonts = (async () => {
  const dir = path.join(process.cwd(), "src/lib/og-fonts");
  const [semibold, extrabold] = await Promise.all([
    readFile(path.join(dir, "schibsted-grotesk-latin-600-normal.woff")),
    readFile(path.join(dir, "schibsted-grotesk-latin-800-normal.woff")),
  ]);
  return [
    { name: "Schibsted Grotesk", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Schibsted Grotesk", data: extrabold, weight: 800 as const, style: "normal" as const },
  ];
})();

/**
 * The link preview for every page (1200×630), in the navy brand: white card, navy headline and kicker,
 * a light-blue corner (the site's strong blue, kept clear of the headline) and the navy booking pill. Satori only lays out flex boxes, so every element with more than one
 * child sets display: flex.
 */
export async function ogImage({ kicker, title }: OgCard) {
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#FFFFFF",
          color: "#132646",
          position: "relative",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -110,
            bottom: -130,
            width: 320,
            height: 320,
            borderRadius: 9999,
            background: "#86C8F7",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1, color: "#132646" }}>Ilyas Solutions</span>
          <span style={{ marginLeft: 14, fontSize: 20, fontWeight: 600, letterSpacing: 2, color: "#46536B" }}>WEBBYRÅ OG SYSTEMUTVIKLER</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 900 }}>
          <span style={{ fontSize: 28, fontWeight: 600, color: "#1D3765" }}>{kicker}</span>
          <span style={{ fontSize: size, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>{title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <span
            style={{
              display: "flex",
              padding: "14px 30px",
              borderRadius: 9999,
              background: "#1D3765",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            Book en gratis prat
          </span>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#46536B" }}>ilyassolutions.no · Oslo</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts },
  );
}
