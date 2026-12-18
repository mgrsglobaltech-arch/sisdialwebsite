"use client";
/* Site-wide motion, ported from the approved demo: smooth scroll, in-page anchors, reveals,
   word-split headlines, count-ups, tilt cards, custom cursor and magnetic buttons. Re-applied on every page change. */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { finePointer, reducedMotion } from "@/lib/scene/util";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function countUp(el: HTMLElement, to: number, dur = 1.6) {
  const pre = el.dataset.prefix || "", o = { v: 0 };
  if (reducedMotion()) { el.textContent = pre + to; return; }
  gsap.to(o, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { el.textContent = pre + Math.round(o.v); } });
}

export function scrollToTarget(t: Element) {
  if (lenis) lenis.scrollTo(t as HTMLElement, { offset: -70, duration: 1.4 });
  else t.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}

export function SiteEffects() {
  const pathname = usePathname();

  // Once: smooth scroll, cursor, in-page anchor handling.
  useEffect(() => {
    const reduce = reducedMotion();
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || url.hash.length < 2) return;
      const t = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!t) return;
      e.preventDefault();
      history.replaceState(null, "", url.hash);
      scrollToTarget(t);
    };
    document.addEventListener("click", onClick);

    const cleanups: (() => void)[] = [];
    if (!reduce && finePointer()) {
      const cur = document.querySelector<HTMLElement>(".cursor");
      if (cur) {
        const ring = cur.querySelector(".cring")!, dot = cur.querySelector(".cdot")!;
        const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" }), ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
        const dx = gsap.quickTo(dot, "x", { duration: 0.08 }), dy = gsap.quickTo(dot, "y", { duration: 0.08 });
        const move = (e: PointerEvent) => { cur.classList.add("ready"); rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); };
        const over = (e: PointerEvent) => cur.classList.toggle("big", !!(e.target as Element).closest?.("a,button,.tilt,input,select,textarea,summary"));
        addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerover", over);
        cleanups.push(() => { removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); });
      }
    }
    return () => { document.removeEventListener("click", onClick); cleanups.forEach(f => f()); lenis?.destroy(); lenis = null; };
  }, []);

  // Every page: reveals, headlines, counters, tilt, magnetic buttons.
  useEffect(() => {
    const reduce = reducedMotion();
    const ctx = gsap.context(() => {
      // Headline words are wrapped on the server (components/Split.tsx); here they only animate.
      if (!reduce) document.querySelectorAll(".split").forEach(h => {
        gsap.from(h.querySelectorAll(".w>span"), { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
      });
      if (reduce) gsap.set(".rv", { opacity: 1, y: 0 });
      else ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out" }) });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach(el => {
        ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => countUp(el, +el.dataset.count!, +(el.dataset.dur || 1.6)) });
      });
    });
    const off: (() => void)[] = [];
    if (!reduce && matchMedia("(hover:hover)").matches) {
      document.querySelectorAll<HTMLElement>(".tilt").forEach(c => {
        const mv = (e: PointerEvent) => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
        };
        const lv = () => { c.style.transform = ""; };
        c.addEventListener("pointermove", mv); c.addEventListener("pointerleave", lv);
        off.push(() => { c.removeEventListener("pointermove", mv); c.removeEventListener("pointerleave", lv); });
      });
    }
    if (!reduce && finePointer()) {
      document.querySelectorAll<HTMLElement>(".btn").forEach(b => {
        const bx = gsap.quickTo(b, "x", { duration: 0.5, ease: "elastic.out(1,.4)" }), by = gsap.quickTo(b, "y", { duration: 0.5, ease: "elastic.out(1,.4)" });
        const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * 0.25); by((e.clientY - r.top - r.height / 2) * 0.35); };
        const lv = () => { bx(0); by(0); };
        b.addEventListener("pointermove", mv); b.addEventListener("pointerleave", lv);
        off.push(() => { b.removeEventListener("pointermove", mv); b.removeEventListener("pointerleave", lv); });
      });
    }
    // Arriving on /#section from another page: scroll there once the page has laid out.
    if (location.hash.length > 1) {
      const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) requestAnimationFrame(() => scrollToTarget(t));
    } else lenis?.scrollTo(0, { immediate: true });
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(refresh); ctx.revert(); off.forEach(f => f()); };
  }, [pathname]);

  return null;
}
