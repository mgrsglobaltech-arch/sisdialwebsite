"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { withMotion } from "@/lib/motion";
import type { Content } from "@/content/types";
import { inr, plural } from "@/lib/format";
import { TONES, walkerHTML } from "@/lib/scene/walker";
import { LANES, streetHTML } from "@/lib/scene/street";
import { esc, reducedMotion } from "@/lib/scene/util";
import { whenNear } from "@/lib/scene/when-near";
import { Split } from "@/components/Split";

const MARK = '<svg class="logo" viewBox="0 0 100 112"><use href="#sisdial-mark"/></svg>';
/** Promoters walking down a night market street with hologram backpacks that cycle through the Sisdial mark and client logos. */
export function BackpackStage({ content }: { content: Content }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = ref.current!;
    return whenNear(stage, () => {
    const reduce = reducedMotion();
    const clients = content.clients.filter(c => c.onScreens).slice(0, 8);
    const items = [{ c: "#99C353", h: MARK }, ...clients.slice(0, 3).map(c => ({ c: c.glow, h: `<img class="clogo" src="${esc(c.logo.src)}" alt="">` })),
      { c: "#99C353", h: MARK }, ...clients.slice(3).map(c => ({ c: c.glow, h: `<img class="clogo" src="${esc(c.logo.src)}" alt="">` }))];
    const timers: ReturnType<typeof setInterval>[] = [];
    const street = document.createElement("div");
    street.className = "street" + (reduce ? " still" : "");
    street.innerHTML = streetHTML();
    stage.prepend(street);
    const world = street.querySelector<HTMLElement>(".world")!;
    const walkers = LANES.map((lane, k) => {
      const lanes = document.createElement("div");
      lanes.className = `bp-lane drift-${lane.drift}`;
      lanes.style.cssText = `left:${lane.left}cqw;--z:${lane.z}cqw;animation-delay:${lane.delay}s`;
      const w = document.createElement("div");
      const d = `${(-k * 0.37).toFixed(2)}s`;
      w.className = "walker"; w.style.animationDelay = d;
      w.innerHTML = walkerHTML(k, TONES[k % TONES.length]);
      w.querySelectorAll<HTMLElement>(".leg,.arm").forEach(x => (x.style.animationDelay = d));
      lanes.appendChild(w); world.appendChild(lanes);
      const img = w.querySelector<HTMLElement>(".img")!;
      img.innerHTML = items.map(it => `<div class="item" style="--c:${it.c}">${it.h}</div>`).join("") + "<i></i><i></i><i></i><i></i><i></i>";
      const els = [...img.querySelectorAll<HTMLElement>(".item")]; let i = k * 2;
      const show = () => {
        els.forEach(x => x.classList.remove("on")); els[i % els.length].classList.add("on");
        w.style.setProperty("--c", items[i % items.length].c); i++;
      };
      show(); if (!reduce) timers.push(setInterval(show, 2800 + k * 350));
      return lanes;
    });
    // Animations only run while the street is on screen.
    const io = new IntersectionObserver(([e]) => street.classList.toggle("paused", !e.isIntersecting));
    io.observe(stage);
    return () => { io.disconnect(); timers.forEach(clearInterval); walkers.forEach(w => w.remove()); street.remove(); };
    });
  }, [content.clients]);
  return (
    <div className="bp-stage rv" ref={ref} aria-hidden="true">
      <div className="bp-spec"><span>3D hologram fan</span><span>2 × 2 ft transparent case</span><span>Worn as a backpack</span></div>
      <div className="bp-place"><i />Laad Bazaar, Hyderabad · by night</div>
    </div>
  );
}

export function BackpackCalculator({ content }: { content: Content }) {
  const { tiers, pricePerDevicePerDay: price } = content.backpack;
  const [t, setT] = useState(0);
  const [dev, setDev] = useState(15);
  const [day, setDay] = useState(10);
  const min = tiers[t].minimum;
  const devices = Math.max(dev, min);
  const total = devices * day * price;
  const [shown, setShown] = useState(total);
  const o = useRef({ v: total });
  useEffect(() => withMotion(({ gsap }) => {
    const tw = gsap.to(o.current, { v: total, duration: reducedMotion() ? 0 : 0.5, ease: "power2.out", onUpdate: () => setShown(o.current.v) });
    return () => { tw.kill(); };
  }), [total]);
  const query = new URLSearchParams({ topic: "Backpack billboards", message: `${tiers[t].name}: ${plural(devices, "device")} × ${plural(day, "day")}, estimate ${inr(total)} + GST.` }).toString();
  return (
    <div className="bp-calc panel rv">
      <div className="field" role="group" aria-label="City tier"><span className="lbl">City tier</span>
        <div className="opts">{tiers.map((x, i) => (
          <button key={x.name} className="opt" aria-pressed={i === t} onClick={() => setT(i)}>{x.name}<small>{x.cities} · min {x.minimum}</small></button>
        ))}</div>
      </div>
      <div className="field"><span className="lbl" id="bp-dev">Devices <small style={{ color: "var(--muted)", fontWeight: 500 }}>(minimum {min})</small></span>
        <div className="stepper" role="group" aria-labelledby="bp-dev">
          <button onClick={() => setDev(Math.max(min, devices - 1))} aria-label="Fewer devices" disabled={devices <= min}>−</button>
          <output aria-live="polite">{devices}</output>
          <button onClick={() => setDev(devices + 1)} aria-label="More devices">+</button>
        </div>
      </div>
      <div className="field"><span className="lbl" id="bp-day">Days</span>
        <div className="stepper" role="group" aria-labelledby="bp-day">
          <button onClick={() => setDay(Math.max(1, day - 1))} aria-label="Fewer days" disabled={day <= 1}>−</button>
          <output aria-live="polite">{day}</output>
          <button onClick={() => setDay(day + 1)} aria-label="More days">+</button>
        </div>
      </div>
      <div className="total">
        <div><div className="sum">{plural(devices, "device")} × {plural(day, "day")} × {inr(price)}</div><div className="amt">{inr(shown)}</div></div>
        <Link href={`/contact?${query}`} className="btn btn-ink">Request backpacks <span className="arr">→</span></Link>
      </div>
      <p className="fine">{inr(price)} per device per day + 18% GST. Above the minimum, any number of devices.</p>
    </div>
  );
}

export function Backpacks({ content }: { content: Content }) {
  return (
    <section className="bp" id="backpacks">
      <div className="wrap">
        <div className="bp-head">
          <div><p className="eyebrow rv">Backpack billboards</p>
            <Split>Walk your ad <em>into the crowd.</em></Split></div>
          <p className="lede rv">A 3D hologram fan in a 2 × 2 ft transparent case, worn like a backpack by trained promoters. Your ad floats in the air, right where customers walk: markets, malls, bus stands, events and college fests.</p>
        </div>
        <div className="bp-grid">
          <BackpackStage content={content} />
          <BackpackCalculator content={content} />
        </div>
        <div className="ig rv">
          <div className="ig-head"><b>See our backpack campaigns</b><a href={content.settings.social.instagram} rel="noopener" className="btn btn-ghost-dark">@sisdialprivatelimited on Instagram <span className="arr">→</span></a></div>
          <div className="ig-grid">
            {content.gallery.map((g, i) => (
              <div className="ig-slot" key={i}>
                {g.src ? (g.kind === "video"
                  ? <video src={g.src} muted loop playsInline autoPlay preload="none" aria-label={g.caption} />
                  : <img src={g.src} alt={g.caption} loading="lazy" />)
                  : <span className="ph">[{g.caption} {i + 1}]</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
