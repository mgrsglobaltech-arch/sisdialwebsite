/**
 * GSAP, ScrollTrigger and Lenis are loaded after the page has painted, so they never delay the first view.
 * Every animation waits for this promise; the page works (without motion) if it never resolves.
 */
import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

export type Motion = { gsap: typeof Gsap; ScrollTrigger: typeof ST };
let motion: Promise<Motion> | null = null;
let ready: Motion | null = null;

export function loadMotion(): Promise<Motion> {
  return (motion ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return (ready = { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger });
  }));
}

/** The loaded libraries, or null if they are not loaded yet. */
export const motionNow = () => ready;

/** Runs `fn` once motion is loaded, unless the returned cleanup ran first; the cleanup also undoes what `fn` returned. */
export function withMotion(fn: (m: Motion) => void | (() => void)) {
  let dead = false, undo: void | (() => void);
  loadMotion().then(m => { if (!dead) undo = fn(m); }).catch(() => {});
  return () => { dead = true; if (typeof undo === "function") undo(); };
}
