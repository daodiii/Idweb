const BASE = "/images/bjorvika/oslo-";
/** Same sources as the homepage moment (components/home/moment.tsx); the band here is a little lower. */
const SIZES = "(max-width: 1160px) 1257px, (max-width: 1684px) 109vw, max(100vw, 1829px)";
const sett = (lag: string, ext: string, widths: number[]) => widths.map((w) => `${BASE}${lag}-${w}.${ext} ${w}w`).join(", ");

function Lag({ lag, widths, className }: { lag: string; widths: number[]; className: string }) {
  return (
    <picture className={className}>
      <source media="(max-width: 700px)" type="image/avif" srcSet={`${BASE}${lag}-mobil.avif`} />
      <source media="(max-width: 700px)" type="image/webp" srcSet={`${BASE}${lag}-mobil.webp`} />
      <source type="image/avif" srcSet={sett(lag, "avif", widths)} sizes={SIZES} />
      {/* layered art with its own AVIF/WebP sizes; next/image would break the stacking */}
      <img src={`${BASE}${lag}-${widths[0]}.webp`} srcSet={sett(lag, "webp", widths)} sizes={SIZES} alt="" decoding="async" />
    </picture>
  );
}

/**
 * Oslo, painted: Bjørvika from Ekeberg under the northern lights, the picture made for the homepage (PR #83/#84) in the
 * fjord's brush. A fork of the homepage moment without its headline, so /webbyra-oslo shows the city it is about.
 * Only cheap transforms move (the aurora drifts, the ferry crosses); reduced motion holds it still.
 */
export function OsloMaleri() {
  return (
    <figure className="os-art" aria-label="Malt bilde av Bjørvika i Oslo under nordlyset">
      <div className="os-layers" aria-hidden="true">
        <Lag lag="himmel" widths={[1280, 1920, 2560]} className="os-sky" />
        <Lag lag="lys" widths={[1280]} className="os-aurora" />
        <Lag lag="by" widths={[1280, 1920, 2560]} className="os-city" />
        <svg className="os-ferry" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMid slice">
          <g className="os-ferry-g">
            <image href={`${BASE}ferge.webp`} x="485.5" y="406.5" width="221" height="74.5" />
          </g>
        </svg>
      </div>
      <figcaption className="wrap">Bjørvika sett fra Ekeberg, malt av oss.</figcaption>
    </figure>
  );
}
