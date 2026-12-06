/**
 * The Nidus lockup (woven N + NIDUS), vector, from the brand kit (selgenettside/nidus-brand-v2/logo/svg). "light" is the
 * green-and-copper logo for light grounds; "dark" is white and copper for the Forest footer. The link around it carries
 * the accessible name, so the image itself is decorative.
 */
const SRC = {
  light: "/images/brand/nidus-logo-liggende-farge.svg",
  dark: "/images/brand/nidus-logo-liggende-farge-mork.svg",
} as const;

export function NidusLogo({ ground = "light", eager = false }: { ground?: "light" | "dark"; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static SVG; next/image adds nothing here
    <img
      className="logo-lockup"
      src={SRC[ground]}
      alt=""
      aria-hidden="true"
      width={1845}
      height={580}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
