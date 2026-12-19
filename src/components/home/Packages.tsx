"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motionNow, withMotion } from "@/lib/motion";
import type { Content, Package } from "@/content/types";
import { inr } from "@/lib/format";
import { reducedMotion } from "@/lib/scene/util";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";


function Price({ p }: { p: Package }) {
  const amt = p.pricing.amount == null ? <Ph>PRICE</Ph> : inr(p.pricing.amount);
  const unit = p.pricing.kind === "perDay" ? "per vehicle, per day" : p.pricing.label;
  const from = p.pricing.kind === "perDay" ? (p.pricing.examples.length ? "Daily rate" : "From") : "Fixed price";
  return (
    <>
      <div className="from">{from}</div>
      <div className="amt">{amt}</div>
      <div className="unit">{unit}</div>
      <ul>{p.pricing.kind === "perDay" && p.pricing.examples.map(e => <li key={e.days}>{e.days} days · <b>{e.total == null ? <Ph>PRICE</Ph> : inr(e.total)}</b></li>)}</ul>
      {p.note && <p className="pnote">{p.note}</p>}
      {p.extras && <span className="gift">+ {p.extras}</span>}
    </>
  );
}

export function Packages({ content, headingLevel = 2 }: { content: Content; headingLevel?: 1 | 2 }) {
  const pk = content.packages;
  const start = Math.max(0, pk.findIndex(p => p.key === "multi"));
  const [idx, setIdx] = useState(start);
  const [shown, setShown] = useState(start);
  const ref = useRef<HTMLElement>(null);
  const busy = useRef<{ progress(n: number): unknown } | null>(null);
  const logos = content.clients.filter(c => c.onScreens).slice(0, 9);
  const [tile, setTile] = useState(0);

  useEffect(() => {
    const t = reducedMotion() ? null : setInterval(() => setTile(n => (n + 1) % 10), 650);
    const stop = withMotion(({ gsap }) => {
      gsap.set("#pkWord", { xPercent: -50, yPercent: -50 });
      gsap.set("#bigscreen", { rotationY: innerWidth < 900 ? -8 : -16, rotationX: 6, transformPerspective: 1400 });
    });
    return () => { if (t) clearInterval(t); stop(); };
  }, []);

  const go = useCallback((n: number, dir = 1) => {
    n = (n + pk.length) % pk.length;
    if (n === idx) return;
    setIdx(n);
    const m = motionNow();
    if (reducedMotion() || !m) { setShown(n); return; }
    const { gsap } = m;
    busy.current?.progress(1);
    const sec = ref.current!;
    const parts = sec.querySelectorAll(".info > *, .price > *");
    busy.current = gsap.timeline()
      .to(parts, { y: -18 * dir, opacity: 0, duration: 0.25, stagger: 0.02, ease: "power2.in" })
      .to("#pkWord", { xPercent: -50 - 12 * dir, opacity: 0, duration: 0.3 }, 0)
      .to("#bigscreen", { rotationY: 60 * dir, opacity: 0.2, duration: 0.35, ease: "power2.in" }, 0)
      .add(() => setShown(n))
      .fromTo("#bigscreen", { rotationY: -70 * dir }, { rotationY: innerWidth < 900 ? -8 : -16, opacity: 1, duration: 0.9, ease: "power3.out" })
      .fromTo("#pkWord", { xPercent: -50 + 12 * dir }, { xPercent: -50, opacity: 1, duration: 0.9, ease: "power3.out" }, "<")
      .add(() => {
        gsap.fromTo(sec.querySelectorAll(".info > *, .price > *"), { y: 22 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out" });
      }, "<.1");
  }, [idx, pk.length]);

  const sx = useRef<number | null>(null);
  const p = pk[shown];
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="pk" id="packages" aria-roledescription="carousel" aria-label="Packages" ref={ref}
      style={{ ["--accent" as string]: pk[idx].accent, ["--pk-bg" as string]: pk[idx].background }}
      onKeyDown={e => { if (e.key === "ArrowRight") go(idx + 1, 1); if (e.key === "ArrowLeft") go(idx - 1, -1); }}>
      <div className="pkword" aria-hidden="true" id="pkWord">{p.word}</div>
      <div className="wrap head">
        <div><p className="eyebrow">Packages</p><Split as={H}>Pick how your <em>ad rides.</em></Split></div>
        <p className="lede" style={{ maxWidth: "36ch" }}>Four ways to book. {content.settings.gstNote}</p>
      </div>
      <div className="wrap grid">
        <div className="info" aria-live="polite" id="pk-panel" role="tabpanel">
          <div className="num">0{shown + 1} / 0{pk.length}</div>
          <h3>{p.name}</h3>
          <span className="slot">{p.slot}</span>
          {p.slot.startsWith("Evening") && <p className="hours">{content.settings.eveningHours.map(h => `${h.hours} in ${h.tiers}`).join(" · ")}</p>}
          <p>{p.description}</p>
          <div className="chips">{p.durations.map(c => <span key={c}>{c}</span>)}</div>
        </div>
        <div className="stagewrap"
          onPointerDown={e => (sx.current = e.clientX)}
          onPointerUp={e => { if (sx.current === null) return; const d = e.clientX - sx.current; if (Math.abs(d) > 40) go(idx + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); sx.current = null; }}>
          <div className="bigscreen" id="bigscreen" aria-hidden="true">
            <div className={"bs bs-banner" + (p.key === "static" ? " active" : "")}><small>DAYTIME · 3 FT × 5 FT BANNER</small><b>Your banner.<br />3 hours a day.</b></div>
            <div className={"bs bs-multi" + (p.key === "multi" ? " active" : "")}>
              {logos.map((c, i) => <i key={c.name} className={"lg" + (tile === i ? " on" : "")}><img src={c.logo.src} alt="" loading="lazy" /></i>)}
              <i className={"you" + (tile === 9 ? " on" : "")}>Your<br />ad</i>
              <p>10 brands · 1 screen · 60 plays each</p>
            </div>
            <div className={"bs bs-solo" + (p.key === "dedicated" ? " active" : "")}><small>DEDICATED</small><b>Only you.</b></div>
            <div className={"bs bs-class" + (p.key === "classifieds" ? " active" : "")}>
              <div>Bike for sale · 2022 model <em>₹45,000</em></div>
              <div>To-let · 2BHK, MVP Colony <em>Call now</em></div>
              <div>Plots · New venture launch <em>Site visit</em></div>
            </div>
          </div>
        </div>
        <div className="price"><Price p={p} /></div>
      </div>
      <div className="wrap ctrl">
        <div className="tabs" role="tablist" aria-label="Choose a package">
          {pk.map((x, i) => (
            <button key={x.key} role="tab" aria-selected={i === idx} aria-controls="pk-panel" onClick={() => go(i, i > idx ? 1 : -1)}>{x.name}</button>
          ))}
        </div>
        <div className="arrows">
          <button onClick={() => go(idx - 1, -1)} aria-label="Previous package">←</button>
          <button onClick={() => go(idx + 1, 1)} aria-label="Next package">→</button>
        </div>
      </div>
      <div className="wrap note">
        <span><b>{content.settings.walletNote.split("?")[0]}?</b>{content.settings.walletNote.split("?").slice(1).join("?")}</span>
        <span>Also: <Link href="/#backpacks" style={{ color: "var(--accent)", fontWeight: 600 }}>backpack billboards →</Link> · + 18% GST</span>
      </div>
    </section>
  );
}
