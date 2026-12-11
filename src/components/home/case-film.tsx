"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short silent case film that loops in its card. It loads nothing until the card comes near the screen, plays only
 * while the card is in view, and stays on its still poster for visitors with reduced motion or data saving turned on.
 * The button pauses and resumes it (films over five seconds must be stoppable).
 */
export function CaseFilm({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(true); // until the script knows motion is welcome, show the poster
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const quiet =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (quiet) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setStill(false); // the observer's first call says motion is welcome here: show the pause button
        if (e.isIntersecting && !pausedRef.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (next) v.pause();
    else v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        className="wk-film"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      {!still && (
        <button type="button" className="wk-film-pp" onClick={toggle} aria-pressed={paused}>
          {paused ? "Spill av" : "Pause"}
        </button>
      )}
    </>
  );
}
