"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * A nav link that knows when it points at the page being shown, so the header can mark «where am I» (aria-current
 * plus the underline in a-klar.css). `match` is the path prefix that counts as this section, for links like
 * «Tjenester» whose href is an anchor on the homepage but whose pages live under /tjenester.
 */
export function CurrentLink({ match, href, ...rest }: ComponentProps<typeof Link> & { match?: string }) {
  const pathname = usePathname() ?? "";
  const base = match ?? (typeof href === "string" ? href : "");
  const current = base !== "" && base !== "/" && !base.startsWith("/#") && (pathname === base || pathname.startsWith(base + "/"));
  return <Link href={href} aria-current={current ? "page" : undefined} {...rest} />;
}
