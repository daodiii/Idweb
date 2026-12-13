/**
 * One case film plays at a time, anywhere on the page. A film starts when the visitor points at its card (or, on a
 * touch screen, when the card reaches the middle of the screen) and any other film stops.
 */
let current: HTMLVideoElement | null = null;

export function playOnly(v: HTMLVideoElement) {
  if (current && current !== v) current.pause();
  current = v;
  v.play().catch(() => {});
}

export function stopFilm(v: HTMLVideoElement) {
  v.pause();
  if (current === v) current = null;
}

/** A mouse or trackpad: films wait for the pointer. */
export const canHover = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Reduced motion or data saving: films never load and the still stays. */
export const filmsOff = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/** On touch screens, the band in the middle of the screen where a card's film plays. */
export const MIDDLE_BAND = "-35% 0px -35% 0px";
