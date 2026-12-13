/**
 * The Ilyas Solutions logo: the IS symbol with the name beside it, from the brand kit. "light" is the navy logo on the
 * paper ground; "dark" is the white one on the Forest footer. The link around it carries the accessible name, so the
 * picture itself is hidden from screen readers.
 */
export function BrandLogo({ ground = "light" }: { ground?: "light" | "dark" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small SVG; next/image adds nothing
    <img
      className={`brandmark brandmark-${ground}`}
      src={ground === "dark" ? "/images/brand/ilyas-logo-white.svg" : "/images/brand/ilyas-logo.svg"}
      alt=""
      width={600}
      height={183}
      decoding="async"
    />
  );
}
