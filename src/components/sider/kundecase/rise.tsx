"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A block whose children rise in one after another when it reaches the screen (heading, then text, then the rest).
 * Without script, or with reduced motion, the children are simply there: the hidden state only applies under
 * .rs-armed, which is added by script.
 */
export function Rise({ as: Tag = "div", className, children }: { as?: "div" | "ul"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92) return; // already on screen at load: leave it alone
    el.classList.add("rs-armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("rs-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`rs${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
