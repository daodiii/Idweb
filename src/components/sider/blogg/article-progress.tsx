"use client";

import { useEffect, useRef } from "react";

/**
 * The reading line: a bar along the top of the window in the article's cover colour, as long as the share of the text
 * read. It also marks the table-of-contents link for the section being read (aria-current="location").
 */
export function ArticleProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = document.querySelector<HTMLElement>(".pg-artikkel .ar-body");
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".pg-artikkel .ar-toc a")];
    const heads = links
      .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
      .filter((h): h is HTMLElement => Boolean(h));
    if (!body) return;
    const toc = document.querySelector<HTMLDetailsElement>(".pg-artikkel .ar-toc details");
    if (toc && window.matchMedia("(max-width: 900px)").matches) toc.open = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = body.getBoundingClientRect();
      const span = r.height - window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(1, span)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      let current = -1;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < window.innerHeight * 0.3) current = i;
      });
      links.forEach((a, i) => (i === current ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="ar-progress" ref={bar} aria-hidden="true" />;
}
