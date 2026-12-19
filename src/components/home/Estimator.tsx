"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { withMotion } from "@/lib/motion";
import type { Content } from "@/content/types";
import { inr, plural } from "@/lib/format";
import { onCity, selectCity } from "@/lib/city-event";
import { reducedMotion } from "@/lib/scene/util";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

/** Animated rupee amount. */
function useTween(target: number) {
  const [v, setV] = useState(target);
  const o = useRef({ v: target });
  useEffect(() => withMotion(({ gsap }) => {
    const t = gsap.to(o.current, { v: target, duration: reducedMotion() ? 0 : 0.7, ease: "power2.out", onUpdate: () => setV(o.current.v) });
    return () => { t.kill(); };
  }), [target]);
  return v;
}

const fmt = (x: Date) => x.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export function Estimator({ content }: { content: Content }) {
  const cities = content.cities.filter(c => c.live && c.vehicles > 0);
  const multi = content.packages.find(p => p.key === "multi");
  const perDay = multi?.pricing.amount ?? 1000;
  const packs = multi?.pricing.kind === "perDay" && multi.pricing.examples.length ? multi.pricing.examples : [{ days: 15, total: null }, { days: 25, total: null }];
  const days = packs.map(e => e.days);
  const [ci, setCi] = useState(0);
  const [v, setV] = useState(Math.min(2, cities[0]?.vehicles ?? 1));
  const [all, setAll] = useState(false);
  const [d, setD] = useState(days.includes(15) ? 15 : days[0]);
  const c = cities[ci];
  const vehicles = all ? c.vehicles : Math.min(v, c.vehicles);
  // Package prices win when Sisdial has set them; otherwise estimate at the daily rate (packages cost less).
  const pack = packs.find(e => e.days === d)?.total ?? null;
  const total = vehicles * (pack ?? d * perDay);
  const shown = useTween(total);
  const sum = `${plural(vehicles, "vehicle")} × ${d} days`;
  // Sample dates start tomorrow; worked out in the browser so the prerendered page never goes stale.
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => { const t = new Date(); t.setHours(0, 0, 0, 0); t.setDate(t.getDate() + 1); setStart(t); });
    return () => cancelAnimationFrame(id);
  }, []);
  const end = start && new Date(start.getFullYear(), start.getMonth(), start.getDate() + d - 1);

  useEffect(() => onCity(({ slug }) => {
    const i = cities.findIndex(x => x.slug === slug);
    if (i >= 0) setCi(i);
  }), [cities]);

  const query = new URLSearchParams({ topic: "Vehicle ads", message: `Multi-Ads in ${c.name}: ${sum} package. Please confirm the package price.` }).toString();

  return (
    <section className="light est" id="estimate">
      <div className="wrap">
        <p className="eyebrow rv">Multi-Ads estimate</p>
        <Split>Plan it in <em>ten seconds.</em></Split>
        <div className="grid">
          <div className="panel rv">
            <div className="field" role="group" aria-label="City"><span className="lbl">City</span>
              <div className="opts">{cities.map((x, i) => (
                <button key={x.slug} className="opt" aria-pressed={i === ci} onClick={() => selectCity(x.slug, "est")}>{x.name}<small>{x.vehicles}</small></button>
              ))}</div>
            </div>
            <div className="field" role="group" aria-label="Vehicles"><span className="lbl">Vehicles</span>
              <div className="opts">
                {Array.from({ length: c.vehicles }, (_, i) => i + 1).map(n => (
                  <button key={n} className="opt" aria-pressed={!all && n === vehicles} onClick={() => { setV(n); setAll(false); }}>{n}</button>
                ))}
                <button className="opt" aria-pressed={all} onClick={() => setAll(true)}>Select all ({c.vehicles})</button>
              </div>
            </div>
            <div className="field" role="group" aria-label="Days"><span className="lbl">Days</span>
              <div className="opts">{days.map(x => <button key={x} className="opt" aria-pressed={x === d} onClick={() => setD(x)}>{x} days</button>)}</div>
            </div>
            <div className="total">
              <div>
                <div className="sum">{sum}</div>
                <div className="amt" aria-live="polite">{inr(shown)}</div>
                <div className="gift">{pack == null ? `At the ${inr(perDay)} daily rate. The ${d}-day package costs less; we confirm your price.` : `${d}-day package price`}</div>
              </div>
              <Link href={`/contact?${query}`} className="btn btn-ink">Request this campaign <span className="arr">→</span></Link>
            </div>
            <p className="fine">Excludes 18% GST. City prices may vary.</p>
          </div>
          <aside className="booking rv" aria-label="Sample booking summary">
            <div className="top"><b>{c.name}</b><span className="live"><i></i><span>{plural(c.vehicles, "vehicle")} live</span></span></div>
            <div>{c.routes.map((r, i) => (
              <div key={r.name} className="route" style={{ opacity: i < vehicles ? 1 : 0.4 }}>
                <span className="tick">{i < vehicles ? "✓" : ""}</span>
                <div><b>{r.name}</b><span>{r.areas ?? <Ph>Areas to confirm</Ph>}</span></div>
              </div>
            ))}</div>
            <dl>
              <div><dt>Package</dt><dd>{multi?.name ?? "Multi-Ads"}</dd></div>
              <div><dt>Days</dt><dd>{d}</dd></div>
              <div><dt>Starts</dt><dd>{start ? fmt(start) : "Tomorrow"}</dd></div>
              <div><dt>Ends</dt><dd>{end ? fmt(end) : `+${d - 1} days`}</dd></div>
            </dl>
            <div className="pay"><div><small style={{ color: "var(--muted-d)", fontSize: ".78rem" }}>{sum}</small><br /><b>{inr(shown)}</b></div><span className="btn btn-green">Pay with Razorpay</span></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
