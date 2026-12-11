"use client";

import { useEffect, useRef, useState } from "react";
import { MIDDLE_BAND, canHover, filmsOff, playOnly, stopFilm } from "@/components/home/film-focus";

/**
 * A short silent case film that loops in its card. With a mouse it plays only while the pointer is on the card; on a
 * touch screen it plays while the card is in the middle of the screen. Only one film plays at a time, and it loads
 * nothing until it first plays. Visitors with reduced motion or data saving turned on keep the still poster.
 * On touch screens, where the film starts by itself, a button pauses and resumes it (films over five seconds must be
 * stoppable).
 */
export function CaseFilm({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [touch, setTouch] = useState(false); // shows the pause button once the film may start by itself
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const v = ref.current;
    const card = v?.parentElement;
    if (!v || !card || filmsOff()) return;

    if (canHover()) {
      const enter = () => playOnly(v);
      const leave = () => stopFilm(v);
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      return () => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
        stopFilm(v);
      };
    }

    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setTouch(true);
        if (e.isIntersecting && !pausedRef.current) playOnly(v);
        else stopFilm(v);
      },
      { rootMargin: MIDDLE_BAND },
    );
    io.observe(card);
    return () => {
      io.disconnect();
      stopFilm(v);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (next) stopFilm(v);
    else playOnly(v);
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
      {touch && (
        <button type="button" className="wk-film-pp" onClick={toggle} aria-pressed={paused}>
          {paused ? "Spill av" : "Pause"}
        </button>
      )}
    </>
  );
}
