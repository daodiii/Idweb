"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * «Book en gratis prat»: goes to the quote request. When the page being shown already has it (the homepage, /kontakt,
 * every service page), it scrolls there, so the visitor stays put and a service page's preset choice is kept.
 * Elsewhere, and without JavaScript, it opens /kontakt.
 */
export function BookLink({ onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href">) {
  function go(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    const target = document.getElementById("kontakt");
    if (!target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#kontakt");
  }
  return <Link href="/kontakt" onClick={go} {...rest} />;
}
