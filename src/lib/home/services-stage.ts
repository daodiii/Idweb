/**
 * The services bento: every tile with an example gets its own player. Four examples are canvas scenes (scenes.ts) on a
 * 640×440 canvas scaled into the tile; «Timebestilling» and «Nettbutikk» are live demos (demos.ts), shown here as the
 * customer's phone alone (their timeline of what happens by itself stays on the service pages), on a fixed-width canvas
 * scaled into the tile.
 * Each example builds once, at a calm pace, when most of its tile is on screen, then holds its final frame; nothing loops
 * and nothing waits on the animation to read. Reduced motion shows every example finished at once.
 */
import { playPanel } from "@/lib/home/demo-tabs";
import type { DemoKey, SceneKey } from "@/lib/home/services/data";
import { DEMOS } from "@/lib/home/services/demos";
import { Player } from "@/lib/home/services/scene-kit";
import { SCENES } from "@/lib/home/services/scenes";

/** The demo canvas: the phone (290px) with room for its shadow; its height follows the phone. */
const SOLO_W = 330;
const EASE = "cubic-bezier(.23,1,.32,1)";

const isDemo = (k: string): k is DemoKey => k in DEMOS;
const isScene = (k: string): k is SceneKey => k in SCENES;

type Tile = { frame: HTMLElement; play: () => void; stop: () => void };

function sceneTile(frame: HTMLElement, host: HTMLElement, k: SceneKey, reduce: boolean): Tile {
  const player = new Player(host, reduce);
  if (reduce) player.still(SCENES[k]);
  return { frame, play: () => player.play(SCENES[k], []), stop: () => player.destroy() };
}

function demoTile(frame: HTMLElement, host: HTMLElement, k: DemoKey, reduce: boolean): Tile {
  const wrap = document.createElement("div");
  wrap.className = "dx dmo-wrap";
  const panel = document.createElement("div");
  panel.className = "dmo solo";
  panel.innerHTML = DEMOS[k];
  wrap.append(panel);
  // unplayed, the demo shows its start state (a white time slot on white, say) while the tile scrolls in, so it waits unseen
  if (!reduce) wrap.style.opacity = "0";
  host.append(wrap);

  const layout = () => {
    panel.style.width = `${SOLO_W}px`;
    frame.style.aspectRatio = `${SOLO_W} / ${panel.offsetHeight}`;
    panel.style.transform = `scale(${frame.clientWidth / SOLO_W})`;
  };
  const ro = new ResizeObserver(layout);
  ro.observe(frame);
  layout();

  let stopDemo = () => {};
  const play = () => {
    stopDemo();
    stopDemo = playPanel(panel, reduce);
    wrap.style.removeProperty("opacity");
    if (!reduce) wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: EASE });
  };
  if (reduce) play();
  return {
    frame,
    play,
    stop: () => {
      stopDemo();
      ro.disconnect();
      wrap.remove();
    },
  };
}

export function startServicesStage(root: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tiles: Tile[] = [];
  root.querySelectorAll<HTMLElement>("[data-bt]").forEach((frame) => {
    const k = frame.dataset.bt ?? "";
    const host = frame.querySelector<HTMLElement>(".bt-host");
    if (!host) return;
    if (isDemo(k)) tiles.push(demoTile(frame, host, k, reduce));
    else if (isScene(k)) tiles.push(sceneTile(frame, host, k, reduce));
  });

  // each example builds once, when most of its tile is on screen
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        tiles.find((t) => t.frame === e.target)?.play();
      }),
    { threshold: 0.55 },
  );
  if (!reduce) tiles.forEach((t) => io.observe(t.frame));

  return () => {
    io.disconnect();
    tiles.forEach((t) => t.stop());
  };
}
