import Image from "next/image";

/**
 * The Ilyas Solutions logo: the I-and-S monogram beside the name. "light" is the Marin logo on the paper ground; "dark" is the
 * Papir version on the Forest footer. The link around it carries the accessible name, so the image itself is hidden from
 * screen readers. The files are public/images/brand/ilyas-logo.svg and ilyas-logo-reversed.svg (from the ilyas-brand kit).
 */
export function BrandLogo({ ground = "light" }: { ground?: "light" | "dark" }) {
  const file = ground === "dark" ? "ilyas-logo-reversed.svg" : "ilyas-logo.svg";
  return (
    <Image
      className={`brand-logo brand-logo-${ground}`}
      src={`/images/brand/${file}`}
      alt=""
      aria-hidden="true"
      width={5650}
      height={1727}
      unoptimized
      priority={ground === "light"}
    />
  );
}
