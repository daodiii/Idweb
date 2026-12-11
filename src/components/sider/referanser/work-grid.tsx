"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { MIDDLE_BAND, canHover, filmsOff, playOnly, stopFilm } from "@/components/home/film-focus";

export type Trade = "tannlege" | "bil" | "organisasjon";

export type WorkTile = {
  id: string;
  name: string;
  trade: string;
  tag: Trade;
  /** The client's own colour; the tile is a field of it. */
  colour: string;
  /** Dark ink on light client colours (Ringebu). */
  light?: boolean;
  /** Only clients with a case page link anywhere; the others show their own words instead. */
  href?: string;
  quote?: string;
  /** Tile shape, width / height. */
  ratio: string;
  scene: ReactNode;
  /** Optional muted film of the site that fades in over the still scene while the tile is pointed at. */
  film?: string;
};

const FILTERS: { tag: Trade | "alle"; label: string }[] = [
  { tag: "alle", label: "Alle" },
  { tag: "tannlege", label: "Tannlege" },
  { tag: "bil", label: "Bil" },
  { tag: "organisasjon", label: "Organisasjon" },
];

/**
 * The work grid: each client is a tile in their own colour, two columns of uneven heights with the right column
 * dropped. Hovering a tile (or, on a touch screen, scrolling it into the middle of the screen) sets the tile's
 * scene going: the site scrolls in its frame, the phones step up. The filter above narrows the grid by trade.
 */
export function WorkGrid({
  tiles,
  lede,
}: {
  tiles: WorkTile[];
  lede?: ReactNode;
}) {
  const [tag, setTag] = useState<Trade | "alle">("alle");
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = tiles.filter((t) => tag === "alle" || t.tag === tag);
  const cols = [
    shown.filter((_, i) => i % 2 === 0),
    shown.filter((_, i) => i % 2 === 1),
  ];

  // Tiles below the first screen rise in as they reach it.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...grid.querySelectorAll<HTMLElement>(".rf-item")].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.9);
    items.forEach((el) => el.classList.add("rf-armed"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rf-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tag]);

  // Touch screens have no hover: the tile in the middle of the screen plays instead.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.target.classList.toggle("play", e.isIntersecting)),
      {
        rootMargin: "-35% 0px -35% 0px",
      },
    );
    grid.querySelectorAll(".rf-tile").forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [tag]);

  // A film plays only while the pointer (or keyboard focus) is on its tile, or on a touch screen while the tile is in
  // the middle of the screen, and only one at a time; when it stops, the still scene fades back. With reduced motion
  // or data saving the films never load.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || filmsOff()) return;
    const films = [...grid.querySelectorAll<HTMLVideoElement>(".rf-film")];
    const on = (e: Event) => (e.target as HTMLElement).classList.add("is-on");
    const off = (e: Event) => (e.target as HTMLElement).classList.remove("is-on");
    films.forEach((v) => {
      v.addEventListener("playing", on);
      v.addEventListener("pause", off);
    });
    const undo: (() => void)[] = [];
    if (canHover()) {
      films.forEach((v) => {
        const item = v.closest(".rf-item");
        if (!item) return;
        const enter = () => playOnly(v);
        const leave = () => stopFilm(v);
        const evs = [["pointerenter", enter], ["pointerleave", leave], ["focusin", enter], ["focusout", leave]] as const;
        evs.forEach(([n, f]) => item.addEventListener(n, f));
        undo.push(() => evs.forEach(([n, f]) => item.removeEventListener(n, f)));
      });
    } else {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) playOnly(v);
            else stopFilm(v);
          }),
        { rootMargin: MIDDLE_BAND },
      );
      films.forEach((v) => io.observe(v));
      undo.push(() => io.disconnect());
    }
    return () => {
      undo.forEach((f) => f());
      films.forEach((v) => {
        stopFilm(v);
        v.removeEventListener("playing", on);
        v.removeEventListener("pause", off);
        v.classList.remove("is-on");
      });
    };
  }, [tag]);

  return (
    <>
      <div className="rf-bar">
        <div className="rf-filter" role="group" aria-label="Vis kunder innen">
          {FILTERS.map((f) => {
            const n =
              f.tag === "alle"
                ? tiles.length
                : tiles.filter((t) => t.tag === f.tag).length;
            return (
              <button
                key={f.tag}
                type="button"
                aria-pressed={tag === f.tag}
                onClick={() => setTag(f.tag)}
              >
                <span>{f.label}</span>
                <sup>{n}</sup>
              </button>
            );
          })}
        </div>
        {lede}
      </div>
      <p className="rf-live" aria-live="polite">
        {tag === "alle"
          ? ""
          : `Viser ${shown.length} av ${tiles.length} kunder.`}
      </p>

      <div className="rf-grid" ref={gridRef}>
        {cols.map((col, ci) => (
          <ul className="rf-col" key={ci}>
            {col.map((t) => (
              <li key={t.id}>
                <Tile t={t} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </>
  );
}

function Tile({ t }: { t: WorkTile }) {
  const style = { "--tc": t.colour, aspectRatio: t.ratio } as CSSProperties;
  const field = (
    <div
      className={`rf-tile rf-${t.id}${t.light ? " is-light" : ""}`}
      style={style}
    >
      {t.scene}
      {t.film && (
        <video
          className="rf-film"
          src={t.film}
          muted
          playsInline
          loop
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </div>
  );
  const caption = (
    <div className="rf-cap">
      <b>{t.name}</b>
      <span>{t.trade}</span>
      {t.href ? (
        <span className="rf-more">
          Se casen <Arrow size={14} />
        </span>
      ) : (
        t.quote && <blockquote>«{t.quote}»</blockquote>
      )}
    </div>
  );
  return t.href ? (
    <Link href={t.href} className="rf-item rf-link">
      {field}
      {caption}
    </Link>
  ) : (
    <figure className="rf-item">
      {field}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** A browser frame whose page scrolls while its tile plays. */
export function Desk({
  src,
  alt,
  h,
  className,
}: {
  src: string;
  alt: string;
  h: number;
  className?: string;
}) {
  return (
    <div className={`rf-desk ${className ?? ""}`}>
      <div className="rf-desk-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="rf-desk-view">
        <Image
          src={src}
          alt={alt}
          loading="eager"
          fetchPriority="low"
          width={1440}
          height={h}
          sizes="(max-width: 860px) 80vw, 480px"
        />
      </div>
    </div>
  );
}

/** A phone; with a tall source its screen scrolls while the tile plays. */
export function Phone({
  src,
  alt,
  h = 2532,
  w = 1170,
  className,
}: {
  src: string;
  alt: string;
  h?: number;
  w?: number;
  className?: string;
}) {
  return (
    <div className={`rf-phone ${className ?? ""}`}>
      <div className="rf-phone-view">
        <Image
          src={src}
          alt={alt}
          loading="eager"
          fetchPriority="low"
          width={w}
          height={h}
          sizes="(max-width: 860px) 40vw, 200px"
        />
      </div>
    </div>
  );
}
