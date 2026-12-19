"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { withMotion } from "@/lib/motion";
import type { Content } from "@/content/types";
import { inr, plural } from "@/lib/format";
import { reducedMotion } from "@/lib/scene/util";
import { Split } from "@/components/Split";

/** The real campaign reel: which campaign is on screen, by time in /campaigns/bp-reel.mp4. */
const REEL = [
  { t: 0, label: "CMR Shopping Mall" }, { t: 3.5, label: "Wonderla" }, { t: 7, label: "Valli Silks" },
  { t: 10.5, label: "CMR Shopping Mall" }, { t: 14, label: "Valli Silks" }, { t: 17, label: "Wonderla" },
  { t: 20.5, label: "Valli Silks" }, { t: 23, label: "CMR Shopping Mall" }, { t: 25.5, label: "Wonderla" },
];

/** A muted video that loads and plays only while on screen; with reduced motion it waits for a tap. */
export function LazyVideo({ src, poster, label, className, onTime }: { src: string; poster?: string | null; label: string; className?: string; onTime?: (t: number) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const v = ref.current!;
    const reduce = reducedMotion();
    if (reduce) { requestAnimationFrame(() => setStill(true)); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.src) v.src = src; v.play().catch(() => setStill(true)); } else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <>
      <video ref={ref} className={className} poster={poster ?? undefined} muted loop playsInline preload="none" aria-label={label}
        onTimeUpdate={onTime ? e => onTime(e.currentTarget.currentTime) : undefined} onPlay={() => setStill(false)} />
      {still && <button type="button" className="vplay" aria-label={`Play ${label}`} onClick={() => { const v = ref.current!; if (!v.src) v.src = src; v.play(); }}><span aria-hidden="true" /></button>}
    </>
  );
}

/** Real hologram backpack campaigns in Hyderabad's streets, as a vertical reel over a blurred copy of itself. */
export function BackpackStage() {
  const [label, setLabel] = useState(REEL[0].label);
  const onTime = (t: number) => {
    const seg = [...REEL].reverse().find(r => t >= r.t) ?? REEL[0];
    if (seg.label !== label) setLabel(seg.label);
  };
  return (
    <div className="bp-stage bp-real rv">
      <div className="bp-amb" aria-hidden="true" />
      <div className="bp-reel">
        <LazyVideo src="/campaigns/bp-reel.mp4" poster="/campaigns/bp-reel-poster.webp" label="Hologram backpack campaigns for CMR Shopping Mall, Wonderla and Valli Silks" onTime={onTime} />
        <div className="bp-live"><i />Real campaign footage</div>
        <div className="bp-cap" aria-live="off"><small>Client</small><b key={label}>{label}</b></div>
      </div>
      <div className="bp-spec"><span>3D hologram fan</span><span>2 × 2 ft transparent case</span><span>Worn as a backpack</span></div>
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
      <p className="fine">{inr(price)} per device per day + 18% GST. Above the minimum, any number of devices. Book at least {content.backpack.leadDays} days before your campaign; available in {content.backpack.onRequest} on request.</p>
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
          <BackpackStage />
          <BackpackCalculator content={content} />
        </div>
        <div className="ig rv">
          <div className="ig-head"><b>See our backpack campaigns</b><a href={content.settings.social.instagram} rel="noopener" className="btn btn-ghost-dark">@sisdialprivatelimited on Instagram <span className="arr">→</span></a></div>
          <div className="ig-grid">
            {content.gallery.map((g, i) => (
              <figure className={"ig-slot" + (g.src ? " filled" : "")} key={i}>
                {g.src ? (g.kind === "video"
                  ? <LazyVideo src={g.src} poster={g.poster} label={`${g.caption} campaign video`} />
                  : <img src={g.src} alt={g.caption} loading="lazy" decoding="async" />)
                  : <span className="ph">[{g.caption} {i + 1}]</span>}
                {g.src && <figcaption><b>{g.caption}</b>{g.city && <small>{g.city}</small>}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
