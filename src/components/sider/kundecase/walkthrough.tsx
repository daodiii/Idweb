"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { CaseStep } from "@/lib/content/kundecase";

type View = "pc" | "mobil";

const NARROW = "(max-width: 760px)";
const isNarrow = () => matchMedia(NARROW).matches;
const subscribeNarrow = (cb: () => void) => {
  const mq = matchMedia(NARROW);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const NAT = { pc: 1440, mobil: 390 } as const;
/** Page pixels scrolled per pixel of the client's site moving in the frame. Below 1, so the walk stays short. */
const RATIO = { pc: 0.6, mobil: 0.42 } as const;

/**
 * «Forsiden, fra topp til bunn»: the client's real front page in a large frame that scrolls with the page, with the
 * parts that matter pinned beside it. The visitor can switch between PC and mobil.
 *
 * Without script (and before hydration) the frame is a plain scroll box and every note is listed, so nothing is
 * hidden. With script the section grows tall, the stage sticks, and the page's scroll drives the picture: progress
 * through the section maps straight onto the picture's offset, and the note whose part has reached the frame's
 * reading line is the lit one. Both follow one measurement, so they cannot disagree.
 */
export function Walkthrough({
  slug,
  name,
  host,
  notes,
  homeHeight,
}: {
  slug: string;
  name: string;
  host: string;
  notes: CaseStep[];
  homeHeight: [number, number];
}) {
  // On a phone the PC frame is too small to read, so the walk opens on the phone frame there until the visitor picks.
  const narrow = useSyncExternalStore(subscribeNarrow, isNarrow, () => false);
  const [pick, setView] = useState<View | null>(null);
  const view: View = pick ?? (narrow ? "mobil" : "pc");
  const [active, setActive] = useState(-1);
  const secRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ dist: 0, scale: 1, fh: 0, len: 0 });

  useEffect(() => {
    const sec = secRef.current;
    const vp = viewRef.current;
    const pic = imgRef.current;
    if (!sec || !vp || !pic) return;
    const idx = view === "pc" ? 0 : 1;
    const ys = notes.map((n) => n.home![idx]);
    let raf = 0;

    const measure = () => {
      sec.classList.add("kw-live");
      const fw = vp.clientWidth;
      const fh = vp.clientHeight;
      const scale = fw / NAT[view];
      const ih = homeHeight[idx] * scale;
      const dist = Math.max(0, ih - fh);
      const len = dist * RATIO[view];
      geo.current = { dist, scale, fh, len };
      sec.style.setProperty("--kw-len", `${Math.round(len)}px`);
      update();
    };
    const update = () => {
      raf = 0;
      const { dist, scale, fh, len } = geo.current;
      const top = sec.querySelector<HTMLElement>(".kw-track")!.getBoundingClientRect().top;
      const p = len > 0 ? Math.min(1, Math.max(0, -top / len)) : 0;
      pic.style.transform = `translate3d(0,${(-p * dist).toFixed(1)}px,0)`;
      // the reading line sits 40 % down the frame; a note lights when its part has reached it
      const siteY = (p * dist + fh * 0.4) / scale;
      let a = -1;
      ys.forEach((y, i) => {
        if (y <= siteY) a = i;
      });
      setActive(a);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [view, notes, homeHeight]);

  /** Scroll the page so this note's part sits on the frame's reading line. */
  const go = (i: number) => {
    const sec = secRef.current;
    const track = sec?.querySelector<HTMLElement>(".kw-track");
    if (!sec || !track || !sec.classList.contains("kw-live")) return;
    const { dist, scale, fh, len } = geo.current;
    if (!dist) return;
    const y = notes[i].home![view === "pc" ? 0 : 1];
    const p = Math.min(1, Math.max(0, (y * scale - fh * 0.4 + 8) / dist));
    const trackTop = track.getBoundingClientRect().top + scrollY;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: trackTop + p * len, behavior: reduce ? "auto" : "smooth" });
  };

  const src = `/images/kunder/${slug}/forside-${view}.webp`;
  const natH = homeHeight[view === "pc" ? 0 : 1];

  return (
    <section ref={secRef} className={`kw kw-${view}`} aria-labelledby="kw-h">
      <div className="kw-track">
        <div className="kw-stage">
          <div className="wrap kc-g kw-g">
            <div className="kw-side">
              <h2 id="kw-h">Forsiden, fra topp til bunn</h2>
              <div className="kw-switch" role="group" aria-label="Vis forsiden på">
                <button type="button" aria-pressed={view === "pc"} onClick={() => setView("pc")}>
                  PC
                </button>
                <button type="button" aria-pressed={view === "mobil"} onClick={() => setView("mobil")}>
                  Mobil
                </button>
              </div>
              <ol className="kw-notes">
                {notes.map((n, i) => (
                  <li key={n.img} className={i === active ? "on" : i < active ? "past" : undefined}>
                    <button type="button" onClick={() => go(i)}>
                      <b>{n.title}</b>
                      <span>{n.text}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="kw-fig">
              <div className="kw-frame">
                {view === "pc" && (
                  <div className="kw-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{host}</span>
                  </div>
                )}
                <div className="kw-view" ref={viewRef} tabIndex={0} aria-label={`Forsiden til ${name}, ${view === "pc" ? "på PC" : "på mobil"}`}>
                  <div className="kw-pic" ref={imgRef}>
                    <Image
                      key={src}
                      src={src}
                      alt={`Hele forsiden til ${name} ${view === "pc" ? "på PC" : "på mobil"}, fra toppen og ned til bunnen`}
                      width={view === "pc" ? 1440 : 600}
                      height={view === "pc" ? natH : Math.round((natH * 600) / 390)}
                      unoptimized
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <figcaption>Forsiden på {host}, tatt 11. desember 2026.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
