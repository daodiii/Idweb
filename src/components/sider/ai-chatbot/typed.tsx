"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * One answer in the page's thread. The text is in the page from the start (for search engines, for reading without script, and
 * under reduced motion). When script runs and the bubble is still below the screen, it waits; when it scrolls into view it shows
 * the typing dots for a moment and then the text writes itself in, once.
 */
export function Typed({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.state = "wait";
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timers.push(window.setTimeout(() => (el.dataset.state = "dots"), delay));
        timers.push(window.setTimeout(() => (el.dataset.state = "write"), delay + 700));
        timers.push(window.setTimeout(() => delete el.dataset.state, delay + 2000));
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [delay]);
  return (
    <div ref={ref} className={`chs-typed ${className}`}>
      <span className="chs-typed-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <div className="chs-typed-body">{children}</div>
    </div>
  );
}
