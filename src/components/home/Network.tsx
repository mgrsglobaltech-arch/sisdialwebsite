"use client";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import type { City, Content } from "@/content/types";
import { AP, GEO, INDIA, TS, project } from "@/lib/geo/india";
import { plural } from "@/lib/format";
import { onCity, selectCity } from "@/lib/city-event";
import { reducedMotion } from "@/lib/scene/util";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

/** A square window onto the map: centre and side length, in map units. */
type View = { x: number; y: number; s: number };
type Level = "india" | "states" | "city";

/** Markers are drawn for a 600-unit window and rescaled as the map zooms, so they keep one size on screen. */
const BASE = 600;
const ROUTE_COLOURS = ["#99C353", "#3FC1C9", "#F2A33A", "#FF6FA3"];

const INDIA_VIEW: View = { x: GEO.w / 2, y: GEO.h / 2, s: Math.max(GEO.w, GEO.h) * 1.04 };
const STATES_VIEW: View = (() => {
  const [x1, y1] = project(19.95, 76.7), [x2, y2] = project(12.55, 84.85);
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, s: Math.max(x2 - x1, y2 - y1) * 1.1 };
})();

const stopsOf = (c: City) => c.routes.flatMap(r => r.stops ?? []);

function cityView(c: City): View {
  const pts = stopsOf(c).map(s => project(s.lat, s.lng));
  if (!pts.length) pts.push(project(c.lat, c.lng));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const minSpan = GEO.k * (c.routes.some(r => r.stops?.length) ? 0.05 : c.routes.some(r => r.areas) ? 0.7 : 0.3);
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), minSpan);
  return { x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2, s: span * 1.9 };
}

const vb = (v: View) => `${(v.x - v.s / 2).toFixed(3)} ${(v.y - v.s / 2).toFixed(3)} ${v.s.toFixed(4)} ${v.s.toFixed(4)}`;
const mk = (x: number, y: number, v: View) => `translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${(v.s / BASE).toFixed(5)})`;

/** Smooth path through points (Catmull-Rom as cubic Béziers). */
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** The zoomed-in city: a street-plan texture, each route's stops and a vehicle driving the route. */
function CityDetail({ c, reduce }: { c: City; reduce: boolean }) {
  const v = cityView(c), u = v.s / BASE;
  const [cx, cy] = project(c.lat, c.lng);
  const routes = c.routes.filter(r => r.stops?.length);
  const ring = !routes.length;
  const ringR = v.s * 0.22;
  return (
    <g className="detail" aria-hidden="true">
      <defs>
        <pattern id={`streets-${c.slug}`} patternUnits="userSpaceOnUse" width={v.s / 16} height={v.s / 16} patternTransform="rotate(14)">
          <path d={`M0 0H${v.s / 16}M0 0V${v.s / 16}`} stroke="rgba(255,255,255,.07)" strokeWidth={u * 1.2} fill="none" />
        </pattern>
        <pattern id={`roads-${c.slug}`} patternUnits="userSpaceOnUse" width={v.s / 4} height={v.s / 4} patternTransform="rotate(-21)">
          <path d={`M0 ${v.s / 8}H${v.s / 4}M${v.s / 9} 0V${v.s / 4}`} stroke="rgba(255,255,255,.1)" strokeWidth={u * 3.2} fill="none" />
        </pattern>
        <radialGradient id={`fade-${c.slug}`}><stop offset=".35" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <mask id={`m-${c.slug}`} maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill={`url(#fade-${c.slug})`} /></mask>
      </defs>
      <g mask={`url(#m-${c.slug})`}>
        <rect x={v.x - v.s / 2} y={v.y - v.s / 2} width={v.s} height={v.s} fill={`url(#streets-${c.slug})`} />
        <rect x={v.x - v.s / 2} y={v.y - v.s / 2} width={v.s} height={v.s} fill={`url(#roads-${c.slug})`} />
      </g>
      {ring && (
        <g>
          <circle cx={cx} cy={cy} r={ringR} fill="rgba(153,195,83,.06)" stroke="rgba(153,195,83,.5)" strokeWidth={u * 1.5} strokeDasharray={`${u * 6} ${u * 6}`} />
          <path id={`ring-${c.slug}`} d={`M${cx - ringR} ${cy}a${ringR} ${ringR} 0 1 0 ${ringR * 2} 0a${ringR} ${ringR} 0 1 0 ${-ringR * 2} 0`} fill="none" />
          <circle r={u * 7} fill="#fff" stroke="#99C353" strokeWidth={u * 3}>
            {!reduce && <animateMotion dur="9s" repeatCount="indefinite" rotate="auto"><mpath href={`#ring-${c.slug}`} /></animateMotion>}
          </circle>
          <text x={cx} y={cy - ringR - u * 12} textAnchor="middle" className="det-note" style={{ fontSize: u * 13 }}>
            {c.routes.map(r => r.areas).filter(Boolean).join(" · ") || "Route areas to confirm"}
          </text>
        </g>
      )}
      {routes.map((r, i) => {
        const pts = r.stops!.map(s => project(s.lat, s.lng));
        const d = smooth(pts), col = ROUTE_COLOURS[i % ROUTE_COLOURS.length];
        return (
          <g key={r.name}>
            <path d={d} fill="none" stroke={col} strokeOpacity=".25" strokeWidth={u * 12} strokeLinecap="round" />
            <path d={d} fill="none" stroke={col} strokeWidth={u * 3} strokeLinecap="round" strokeDasharray={`${u * 10} ${u * 7}`} className="route-line" style={{ ["--dash" as string]: `${u * -34}` }} />
            <circle r={u * 8} fill="#fff" stroke={col} strokeWidth={u * 4}>
              {!reduce && <animateMotion dur={`${7 + i * 2}s`} repeatCount="indefinite" path={d} keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" />}
            </circle>
            {r.stops!.map((s, j) => {
              const [x, y] = pts[j], left = x > v.x + v.s * 0.18;
              return (
                <g key={s.name}>
                  <circle cx={x} cy={y} r={u * 13} fill={col} opacity=".18" />
                  <circle cx={x} cy={y} r={u * 5.5} fill={col} stroke="#0C1016" strokeWidth={u * 2} />
                  <text x={left ? x - u * 12 : x + u * 12} y={y + u * 5} textAnchor={left ? "end" : "start"} className="det-stop" style={{ fontSize: u * 14 }}>{s.name}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

export function Network({ content, headingLevel = 2 }: { content: Content; headingLevel?: 1 | 2 }) {
  const live = content.cities.filter(c => c.live);
  const soon = content.cities.filter(c => !c.live);
  const [sel, setSel] = useState(live[0]?.slug);
  const [level, setLevel] = useState<Level>("india");
  const [reduce, setReduce] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const cur = useRef<View>(INDIA_VIEW);
  const raf = useRef(0);
  const city = live.find(c => c.slug === sel);

  /** Move the window to `to`, easing centre and zoom together (zoom on a log scale, so deep zooms feel even). */
  const fly = (to: View, instant = false) => {
    cancelAnimationFrame(raf.current);
    const el = svg.current; if (!el) return;
    const apply = (v: View) => {
      cur.current = v;
      el.setAttribute("viewBox", vb(v));
      el.querySelectorAll<SVGGElement>("[data-mk]").forEach(g => g.setAttribute("transform", mk(+g.dataset.x!, +g.dataset.y!, v)));
    };
    const from = { ...cur.current };
    if (instant || reducedMotion()) return apply(to);
    const zoomRatio = Math.abs(Math.log(to.s / from.s));
    const dur = 700 + Math.min(zoomRatio, 4) * 260, t0 = performance.now();
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur), e = ease(t);
      apply({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, s: Math.exp(Math.log(from.s) + (Math.log(to.s) - Math.log(from.s)) * e) });
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const go = (l: Level, slug = sel) => {
    const c = live.find(x => x.slug === slug);
    setLevel(l);
    fly(l === "india" ? INDIA_VIEW : l === "city" && c ? cityView(c) : STATES_VIEW);
  };
  const goRef = useRef(go);
  useEffect(() => { goRef.current = go; });

  // A city picked anywhere (map, list or estimator) zooms the map to it.
  useEffect(() => onCity(({ slug }) => { setSel(slug); goRef.current("city", slug); }), []);

  // Start on India, then zoom to Andhra Pradesh & Telangana when the map scrolls into view.
  useEffect(() => {
    requestAnimationFrame(() => setReduce(reducedMotion()));
    const el = box.current!;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => goRef.current("states"), reducedMotion() ? 0 : 1400);
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf.current); };
  }, []);

  const H = headingLevel === 1 ? "h1" : "h2";
  const pinKey = (slug: string) => (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCity(slug, "map"); } };
  const [apx, apy] = project(15.6, 79.4), [tsx, tsy] = project(17.9, 78.9), [callx, cally] = project(16.6, 80.2);
  const crumbs: [Level, string][] = [["india", "India"], ["states", "AP & Telangana"]];
  if (city) crumbs.push(["city", city.name]);

  return (
    <section className="net" id="locations">
      <div className="wrap">
        <p className="eyebrow rv">Live network</p>
        <Split as={H}>Where our vehicles <em>run today.</em></Split>
        <p className="lede rv" style={{ marginTop: 16 }}>Tap a city to zoom in and see the areas each route covers. Book one vehicle, a few, or select all.</p>
        <div className="grid">
          <div className={`mapbox rv lv-${level}`} ref={box}>
            <nav className="mapnav" aria-label="Map zoom">
              {crumbs.map(([l, label], i) => (
                <Fragment key={l}>
                  {i > 0 && <span aria-hidden="true">›</span>}
                  <button type="button" aria-current={level === l ? "true" : undefined} onClick={() => go(l)}>{label}</button>
                </Fragment>
              ))}
            </nav>
            <svg viewBox={vb(INDIA_VIEW)} ref={svg} role="group" aria-label={`Map of India, zoomed to ${level === "india" ? "India" : level === "states" ? "Andhra Pradesh and Telangana" : city?.name}. Live Sisdial cities are marked.`}>
              <path d={INDIA} className="g-india" vectorEffect="non-scaling-stroke" />
              <g className="g-states" onClick={() => level === "india" && go("states")}>
                <path d={TS} className="g-st" vectorEffect="non-scaling-stroke" />
                <path d={AP} className="g-st" vectorEffect="non-scaling-stroke" />
              </g>
              {city && <CityDetail key={city.slug} c={city} reduce={reduce} />}
              <g data-mk="" data-x={tsx} data-y={tsy} transform={mk(tsx, tsy, INDIA_VIEW)} className="st-label"><text textAnchor="middle">TELANGANA</text></g>
              <g data-mk="" data-x={apx} data-y={apy} transform={mk(apx, apy, INDIA_VIEW)} className="st-label"><text textAnchor="middle">ANDHRA PRADESH</text></g>
              <g data-mk="" data-x={callx} data-y={cally} transform={mk(callx, cally, INDIA_VIEW)} className="callout" onClick={() => go("states")}>
                <circle r="34" className="ring" /><path d="M24 -24 L70 -70 H190" fill="none" stroke="rgba(153,195,83,.7)" strokeWidth="1.5" />
                <text x="76" y="-80">Andhra Pradesh &amp; Telangana</text>
                <text x="76" y="-56" className="sub">{live.length} cities live · tap to zoom</text>
              </g>
              {soon.map(c => { const [x, y] = project(c.lat, c.lng); return (
                <g key={c.slug} data-mk="" data-x={x} data-y={y} transform={mk(x, y, INDIA_VIEW)} className="m-soon"><circle r="4" /><text x="9" y="4">{c.name}</text></g>
              ); })}
              {live.map(c => {
                const [x, y] = project(c.lat, c.lng), left = c.lng > 82.2 || (c.lng > 79.8 && c.lat < 14);
                const on = sel === c.slug;
                return (
                  <g key={c.slug} data-mk="" data-x={x} data-y={y} transform={mk(x, y, INDIA_VIEW)}
                    className={"pin" + (on ? " sel" : "") + (on && level === "city" && stopsOf(c).length ? " hide" : "")} tabIndex={0} role="button" aria-pressed={on}
                    aria-label={`${c.name}, ${plural(c.vehicles, "vehicle")}. Zoom in`} onClick={() => selectCity(c.slug, "map")} onKeyDown={pinKey(c.slug)}>
                    <circle className="halo" r="14" fill="rgba(153,195,83,.5)" />
                    <circle r="10" fill="rgba(153,195,83,.25)" />
                    <circle className="core" r="6" fill="#99C353" />
                    <text x={left ? -14 : 14} y={-12} textAnchor={left ? "end" : "start"}>{c.name} · {c.vehicles}</text>
                  </g>
                );
              })}
            </svg>
            <div className="legend">
              {level === "city" && city && city.routes.some(r => r.stops?.length)
                ? city.routes.filter(r => r.stops?.length).map((r, i) => <span key={r.name}><i style={{ background: ROUTE_COLOURS[i % ROUTE_COLOURS.length] }}></i>{r.name}</span>)
                : <><span><i style={{ background: "var(--green)" }}></i>Live</span><span><i style={{ background: "rgba(255,255,255,.3)" }}></i>Coming soon</span></>}
            </div>
          </div>
          <div>
            <div className="cities">
              {live.map(c => (
                <button key={c.slug} className={"city rv" + (sel === c.slug ? " sel" : "")} aria-pressed={sel === c.slug} onClick={() => selectCity(c.slug, "map")}>
                  <div><b>{c.name}</b><span>{c.state} · {c.routes.map((r, i) => <Fragment key={r.name}>{i > 0 && " / "}{r.areas ?? <Ph>Areas to confirm</Ph>}</Fragment>)}</span>
                    <span className="models">{c.routes.map(r => <em key={r.name} className="mtag" title={`${r.name}: franchise model`}>{r.model ?? <Ph>FOFO / FOCO</Ph>}</em>)}</span></div>
                  <div className="vc">{c.vehicles}<small>{c.vehicles === 1 ? "vehicle" : "vehicles"}</small></div>
                </button>
              ))}
            </div>
            {city && <Link className="btn btn-green avail" href={`/contact?${new URLSearchParams({ topic: "Vehicle ads", message: `Please share available dates for ${city.name} (${plural(city.vehicles, "vehicle")}).` })}`}>Check dates in {city.name} <span className="arr">→</span></Link>}
            <p className="avail-note">Live slot availability by date comes with the Sisdial app. Until then, we confirm dates by phone or WhatsApp.</p>
            <div className="soon-card rv">{content.settings.networkNote}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
