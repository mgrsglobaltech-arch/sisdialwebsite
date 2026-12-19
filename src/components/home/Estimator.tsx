"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { withMotion } from "@/lib/motion";
import type { Booking, City, Content, Package } from "@/content/types";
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

type AdType = "multi" | "dedicated" | "classifieds";
const SHARED_SLOTS = 10;
const CLASSIFIED_DAYS = 6; // 5 paid + 1 free
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["M", "T", "W", "T", "F", "S", "S"];

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fmt = (d: Date) => `${d.getDate()} ${MON[d.getMonth()]}`;
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 864e5) + 1;

/** One vehicle of a city: its route, if listed, and its bookings. */
type Vehicle = { key: string; label: string; areas: string | null; booked: Booking[] };
function vehiclesOf(c: City): Vehicle[] {
  return Array.from({ length: c.vehicles }, (_, i) => {
    const r = c.routes[i];
    return { key: `${c.slug}-${i}`, label: `Vehicle ${i + 1}${r ? ` · ${r.name.replace(/^Route \d+\s*·?\s*/, "") || r.name}` : ""}`, areas: r?.areas ?? null, booked: r?.booked ?? [] };
  });
}

/** Is this vehicle free on this day for this kind of ad? Shared ads need a free slot and no solo booking; solo needs an empty day. */
function free(v: Vehicle, day: string, type: AdType) {
  const on = v.booked.filter(b => b.from <= day && day <= b.to);
  if (on.some(b => b.type === "solo")) return false;
  if (type === "dedicated") return on.length === 0;
  return on.reduce((n, b) => n + (b.slots ?? 1), 0) < SHARED_SLOTS;
}

function Calendar({ month, setMonth, min, sel, isFree, onPick, freeDay }: {
  month: Date; setMonth: (d: Date) => void; min: Date; sel: [Date, Date] | null;
  isFree: (day: string) => boolean; onPick: (d: Date) => void; freeDay?: Date | null;
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const canBack = first > new Date(min.getFullYear(), min.getMonth(), 1);
  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={!canBack} aria-label="Previous month">‹</button>
        <b aria-live="polite">{MON[month.getMonth()]} {month.getFullYear()}</b>
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month">›</button>
      </div>
      <div className="cal-grid" role="group" aria-label={`${MON[month.getMonth()]} ${month.getFullYear()}`}>
        {DOW.map((d, i) => <span key={i} className="dow" aria-hidden="true">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const past = d < min, key = ymd(d), ok = !past && isFree(key);
          const inSel = sel && d >= sel[0] && d <= sel[1];
          const edge = sel && (+d === +sel[0] || +d === +sel[1]);
          const gift = freeDay && +d === +freeDay;
          return (
            <button key={i} type="button" disabled={past} onClick={() => onPick(d)}
              className={"day" + (inSel ? " in" : "") + (edge ? " edge" : "") + (!past && !ok ? " busy" : "") + (gift ? " gift" : "")}
              aria-pressed={!!inSel} aria-label={`${d.getDate()} ${MON[d.getMonth()]}${past ? "" : ok ? ", available" : ", booked"}${gift ? ", free day" : ""}`}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <div className="cal-legend" aria-hidden="true"><span><i className="l-in" />Your dates</span><span><i className="l-ok" />Available</span><span><i className="l-busy" />Booked</span></div>
    </div>
  );
}

export function Estimator({ content }: { content: Content }) {
  const cities = content.cities.filter(c => c.live && c.vehicles > 0);
  const pk = (k: Package["key"]) => content.packages.find(p => p.key === k);
  const multi = pk("multi"), dedicated = pk("dedicated"), classifieds = pk("classifieds");
  const perDay = multi?.pricing.amount ?? 1000;
  const packs = multi?.pricing.kind === "perDay" && multi.pricing.examples.length ? multi.pricing.examples : [{ days: 10, total: null }, { days: 15, total: null }, { days: 25, total: null }];
  const types: [AdType, string][] = [["multi", multi?.name ?? "Multi-Ads"], ["dedicated", dedicated?.name ?? "Dedicated"], ["classifieds", classifieds?.name ?? "Classifieds"]];

  const [ci, setCi] = useState(0);
  const c = cities[ci];
  const all = useMemo(() => vehiclesOf(c), [c]);
  const [picked, setPicked] = useState<string[]>(() => all.slice(0, 2).map(v => v.key));
  const chosen = all.filter(v => picked.includes(v.key));
  const [type, setType] = useState<AdType>("multi");
  const [d, setD] = useState(packs.some(p => p.days === 15) ? 15 : packs[0].days);

  // Dates are worked out in the browser, so the prerendered page never goes stale.
  const [today, setToday] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null); // Dedicated only
  const [anchored, setAnchored] = useState(false); // Dedicated: first tap made, waiting for the last day
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const t = new Date(); t.setHours(0, 0, 0, 0);
      const s = addDays(t, 1);
      setToday(s); setMonth(new Date(s.getFullYear(), s.getMonth(), 1)); setStart(s);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => onCity(({ slug }) => {
    const i = cities.findIndex(x => x.slug === slug);
    if (i >= 0) { setCi(i); setPicked(vehiclesOf(cities[i]).slice(0, 2).map(v => v.key)); }
  }), [cities]);

  const length = type === "multi" ? d : type === "classifieds" ? CLASSIFIED_DAYS : start && end ? daysBetween(start, end) : 1;
  const last = start ? (type === "dedicated" ? end ?? start : addDays(start, length - 1)) : null;
  const range: [Date, Date] | null = start && last ? [start, last] : null;
  const dayKeys = range ? Array.from({ length: daysBetween(range[0], range[1]) }, (_, i) => ymd(addDays(range[0], i))) : [];
  const clashes = chosen.filter(v => dayKeys.some(k => !free(v, k, type)));
  const isFree = (day: string) => chosen.length === 0 || chosen.every(v => free(v, day, type));

  const pick = (day: Date) => {
    if (type !== "dedicated") { setStart(day); return; }
    if (!anchored || !start || day < start) { setStart(day); setEnd(null); setAnchored(true); } else { setEnd(day); setAnchored(false); }
  };
  const chooseType = (t: AdType) => { setType(t); setEnd(null); setAnchored(false); };

  // Price: package totals when set; else the daily rate. Dedicated is per vehicle per day; Classifieds per 5 + 1 block.
  const pack = packs.find(e => e.days === d)?.total ?? null;
  const soloRate = dedicated?.pricing.amount ?? null, classifiedRate = classifieds?.pricing.amount ?? null;
  const unit: number | null = type === "multi" ? pack ?? d * perDay : type === "dedicated" ? (soloRate == null ? null : soloRate * length) : classifiedRate;
  const total = unit == null ? null : unit * chosen.length;
  const shown = useTween(total ?? 0);
  const note = type === "multi" ? (pack == null ? `At the ${inr(perDay)} daily rate. The ${d}-day package costs less; we confirm your price.` : `${d}-day package price`)
    : type === "dedicated" ? "Only your ad all evening. One day or a run of days, on free dates."
    : "5 days + 1 day free, in the shared rotation.";
  const sum = `${plural(chosen.length, "vehicle")} × ${plural(length, "day")}`;
  const typeName = types.find(t => t[0] === type)![1];
  const query = new URLSearchParams({ topic: "Vehicle ads", message: `${typeName} in ${c.name}: ${chosen.map(v => v.label).join(", ") || "vehicle to choose"}${range ? `, ${fmt(range[0])} to ${fmt(range[1])}` : ""} (${plural(length, "day")}). Please confirm availability and price.` }).toString();

  return (
    <section className="light est" id="estimate">
      <div className="wrap">
        <p className="eyebrow rv">Plan your campaign</p>
        <Split>Plan it in <em>ten seconds.</em></Split>
        <div className="grid">
          <div className="panel rv">
            <div className="field" role="group" aria-label="City"><span className="lbl">City</span>
              <div className="opts">{cities.map((x, i) => (
                <button key={x.slug} className="opt" aria-pressed={i === ci} onClick={() => selectCity(x.slug, "est")}>{x.name}<small>{x.vehicles}</small></button>
              ))}</div>
            </div>
            <div className="field" role="group" aria-label="Vehicles"><span className="lbl">Vehicles <small className="hint">pick one or more</small></span>
              <div className="opts">
                {all.map(v => (
                  <button key={v.key} className="opt" aria-pressed={picked.includes(v.key)}
                    onClick={() => setPicked(p => p.includes(v.key) ? p.filter(k => k !== v.key) : [...p, v.key])}>{v.label}</button>
                ))}
                {all.length > 1 && <button className="opt" aria-pressed={chosen.length === all.length} onClick={() => setPicked(all.map(v => v.key))}>Select all ({all.length})</button>}
              </div>
            </div>
            <div className="field" role="group" aria-label="Type of ad"><span className="lbl">Type of ad</span>
              <div className="opts">{types.map(([k, name]) => <button key={k} className="opt" aria-pressed={type === k} onClick={() => chooseType(k)}>{name}</button>)}</div>
            </div>
            {type === "multi" && (
              <div className="field" role="group" aria-label="Days"><span className="lbl">Package</span>
                <div className="opts">{packs.map(x => <button key={x.days} className="opt" aria-pressed={x.days === d} onClick={() => setD(x.days)}>{x.days} days</button>)}</div>
              </div>
            )}
            <div className="field"><span className="lbl">{type === "dedicated" ? "Dates: tap the first and last day" : "Start date"}</span>
              {today && month
                ? <Calendar month={month} setMonth={setMonth} min={today} sel={range} isFree={isFree} onPick={pick} freeDay={type === "classifieds" ? last : null} />
                : <div className="cal cal-skeleton" aria-hidden="true" />}
              {range && (
                <p className={"avail" + (chosen.length && clashes.length ? " no" : "")} role="status">
                  {chosen.length === 0 ? "Pick at least one vehicle."
                    : clashes.length ? <>{clashes.map(v => v.label).join(", ")} {clashes.length === 1 ? "is" : "are"} booked on some of these dates. Try other dates or vehicles.</>
                    : <>All selected vehicles are free from {fmt(range[0])} to {fmt(range[1])}.</>}
                </p>
              )}
            </div>
            <div className="total">
              <div>
                <div className="sum">{sum}</div>
                <div className="amt" aria-live="polite">{total == null ? <Ph>PRICE</Ph> : inr(shown)}</div>
                <div className="gift">{note}</div>
              </div>
              <Link href={`/contact?${query}`} className="btn btn-ink">Request this campaign <span className="arr">→</span></Link>
            </div>
            <p className="fine">Excludes 18% GST. City prices may vary. Availability shown is from our booking calendar; our team confirms every booking.</p>
          </div>
          <aside className="booking rv" aria-label="Booking summary">
            <div className="top"><b>{c.name}</b><span className="live"><i></i><span>{plural(c.vehicles, "vehicle")} live</span></span></div>
            <div>{chosen.length ? chosen.map(v => (
              <div key={v.key} className="route"><span className="tick">✓</span><div><b>{v.label}</b><span>{v.areas ?? <Ph>Areas to confirm</Ph>}</span></div></div>
            )) : <div className="route"><div><b>No vehicle selected</b><span>Pick one or more vehicles.</span></div></div>}</div>
            <dl>
              <div><dt>Type of ad</dt><dd>{typeName}</dd></div>
              <div><dt>Days</dt><dd>{type === "classifieds" ? "5 + 1 free" : length}</dd></div>
              <div><dt>Starts</dt><dd>{range ? fmt(range[0]) : "Tomorrow"}</dd></div>
              <div><dt>Ends</dt><dd>{range ? fmt(range[1]) : "-"}</dd></div>
            </dl>
            <div className="pay"><div><small style={{ color: "var(--muted-d)", fontSize: ".78rem" }}>{sum}</small><br /><b>{total == null ? <Ph>PRICE</Ph> : inr(shown)}</b></div><span className="btn btn-green">Pay with Razorpay</span></div>
          </aside>
        </div>
      </div>
    </section>
  );
}

