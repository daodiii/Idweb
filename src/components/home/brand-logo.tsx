/**
 * The Ilyas Solutions wordmark: plain text in the site's face, until a logo is drawn. "light" is Forest green on the
 * paper ground; "dark" is white on the Forest footer. The link around it carries the accessible name, so the text
 * itself is hidden from screen readers.
 */
export function BrandLogo({ ground = "light" }: { ground?: "light" | "dark" }) {
  return (
    <span className={`wordmark wordmark-${ground}`} aria-hidden="true">
      Ilyas Solutions
    </span>
  );
}
