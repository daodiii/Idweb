"use client";

import { useEffect, useRef } from "react";

/** The clauses as a sticky list; the one being read is marked with aria-current. Plain links without JavaScript. */
export function LegalToc({ items }: { items: { id: string; num: string; label: string }[] }) {
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const links = [...(nav.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
    const heads = items.map((i) => document.getElementById(i.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = -1;
      heads.forEach((h, i) => {
        if (h && h.getBoundingClientRect().top < window.innerHeight * 0.35) current = i;
      });
      links.forEach((a, i) => (i === current ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className="lg-toc" aria-label="Innhold" ref={nav}>
      <p>Innhold</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`}>
              <span aria-hidden="true">{i.num}</span>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
