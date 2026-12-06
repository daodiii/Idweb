"use client";

import { useEffect, useRef } from "react";

/**
 * «film» hero: a muted northern-lights timelapse (public/video, public domain) that loops behind the words. The frame
 * opens from a letterbox once (CSS). With reduced motion the video never plays and the poster stays.
 */
export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    v.play().catch(() => {});
  }, []);
  return (
    <div className="hf-pic hff-pic" aria-hidden="true">
      <video ref={ref} muted loop playsInline autoPlay preload="auto" poster="/video/nordlys-poster.jpg">
        <source src="/video/nordlys.webm" type="video/webm" />
        <source src="/video/nordlys.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
