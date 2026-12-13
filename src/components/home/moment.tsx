import { Marker } from "@/components/home/marker";

const BASE = "/images/bjorvika/oslo-";
/** The picture always covers the section, so below about 1680 px it is wider than the screen: 2.86 x the section's height. */
const SIZES = "(max-width: 1160px) 1257px, (max-width: 1684px) 109vw, max(100vw, 1829px)";
const sett = (lag: string, ext: string, widths: number[]) => widths.map((w) => `${BASE}${lag}-${w}.${ext} ${w}w`).join(", ");

/** One layer of the painting: AVIF with WebP as the fallback, and an upright crop for phones (the same 700 px as the CSS). */
function Lag({ lag, widths, className }: { lag: string; widths: number[]; className: string }) {
  return (
    <picture className={className}>
      <source media="(max-width: 700px)" type="image/avif" srcSet={`${BASE}${lag}-mobil.avif`} />
      <source media="(max-width: 700px)" type="image/webp" srcSet={`${BASE}${lag}-mobil.webp`} />
      <source type="image/avif" srcSet={sett(lag, "avif", widths)} sizes={SIZES} />
      {/* a plain img inside picture: layered art with its own AVIF/WebP sizes; next/image would break the stacking */}
      <img
        src={`${BASE}${lag}-${widths[0]}.webp`}
        srcSet={sett(lag, "webp", widths)}
        sizes={SIZES}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

/**
 * The page's one full-width moment. Bjørvika seen from Ekeberg under the northern lights, painted by us with the same
 * brush as the fjord in the hero (scripts/illustrations/bjorvika). The painting is cut into layers so only cheap CSS
 * transforms move: the sky, the aurora (drifting slowly), the city with the fjord and its reflections; the ferry is
 * a small painted layer gliding across the water. Styles in a-klar-calm.css. Reduced motion holds it still.
 */
export function Moment() {
  return (
    <section className="moment" aria-labelledby="moment-h">
      <div className="moment-art" aria-hidden="true">
        <Lag lag="himmel" widths={[1280, 1920, 2560]} className="moment-sky" />
        <Lag lag="lys" widths={[1280]} className="moment-aurora" />
        <Lag lag="by" widths={[1280, 1920, 2560]} className="moment-city" />
        {/* the ferry sits in the painting's own 1600x560 frame, cropped as the pictures are, so it stays on the water at
            every width; its place and size come from the painter (FERRY and the printed sprite box in build.py) */}
        <svg className="moment-ferry" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMid slice">
          <g className="moment-ferry-g">
            <image href={`${BASE}ferge.webp`} x="485.5" y="406.5" width="221" height="74.5" />
          </g>
        </svg>
      </div>
      <div className="wrap moment-in">
        <h2 id="moment-h">
          Du snakker med den som <Marker>bygger</Marker>.
        </h2>
      </div>
    </section>
  );
}
