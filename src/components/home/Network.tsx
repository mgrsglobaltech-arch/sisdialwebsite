"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Content } from "@/content/types";
import { plural } from "@/lib/format";
import { onCity, selectCity } from "@/lib/city-event";
import { reducedMotion } from "@/lib/scene/util";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

gsap.registerPlugin(ScrollTrigger);

/** Simple equirectangular projection of AP & Telangana onto a 600 × 600 box. */
const proj = (lat: number, lng: number) => [40 + (lng - 76.8) * 65, 560 - (lat - 12.6) * 72.2] as const;
const GRID = Array.from({ length: 13 }, (_, i) => i * 50);

export function Network({ content, headingLevel = 2 }: { content: Content; headingLevel?: 1 | 2 }) {
  const live = content.cities.filter(c => c.live);
  const soon = content.cities.filter(c => !c.live);
  const hqOffice = content.settings.offices[0];
  const hq = proj(hqOffice.lat, hqOffice.lng);
  const [sel, setSel] = useState(live[0]?.slug);
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => onCity(({ slug }) => setSel(slug)), []);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<SVGPathElement>(".link").forEach(l => gsap.to(l, { strokeDashoffset: -100, duration: 6, repeat: -1, ease: "none" }));
      gsap.from(".pin", { scale: 0, transformOrigin: "center", stagger: 0.15, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: svg.current, start: "top 75%" } });
    }, svg);
    return () => ctx.revert();
  }, []);
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="net" id="locations">
      <div className="wrap">
        <p className="eyebrow rv">Live network</p>
        <Split as={H}>Where our vehicles <em>run today.</em></Split>
        <p className="lede rv" style={{ marginTop: 16 }}>Tap a city to see every vehicle and the areas each route covers. Book one vehicle, a few, or select all.</p>
        <div className="grid">
          <div className="mapbox rv">
            <svg viewBox="0 0 600 600" ref={svg} role="group" aria-label="Map of Sisdial cities in Andhra Pradesh and Telangana">
              <g className="gridl">{GRID.map(i => <g key={i}><line x1={i} y1={0} x2={i} y2={600} /><line x1={0} y1={i} x2={600} y2={i} /></g>)}</g>
              <text x="120" y="120" fill="rgba(255,255,255,.18)" fontSize="14" letterSpacing="6" fontFamily="var(--font-inter)">TELANGANA</text>
              <text x="250" y="380" fill="rgba(255,255,255,.18)" fontSize="14" letterSpacing="6" fontFamily="var(--font-inter)">ANDHRA PRADESH</text>
              <text x="430" y="470" fill="rgba(120,190,255,.25)" fontSize="14" letterSpacing="4" fontStyle="italic" fontFamily="var(--font-fraunces)">Bay of Bengal</text>
              {live.map(c => { const [x, y] = proj(c.lat, c.lng); return <path key={c.slug} className="link" d={`M${hq[0]} ${hq[1]} Q${(hq[0] + x) / 2 + 40} ${(hq[1] + y) / 2} ${x} ${y}`} fill="none" stroke="rgba(153,195,83,.35)" strokeWidth="1.5" strokeDasharray="4 6" />; })}
              {soon.map(c => { const [x, y] = proj(c.lat, c.lng); return <g key={c.slug} className="soon"><circle cx={x} cy={y} r="4" /><text x={x + 9} y={y + 4}>{c.name}</text></g>; })}
              {live.map(c => {
                const [x, y] = proj(c.lat, c.lng), left = x > 420;
                return (
                  <g key={c.slug} className={"pin" + (sel === c.slug ? " sel" : "")} tabIndex={0} role="button" aria-pressed={sel === c.slug}
                    aria-label={`${c.name}, ${plural(c.vehicles, "vehicle")}`}
                    onClick={() => selectCity(c.slug, "map")}
                    onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCity(c.slug, "map"); } }}>
                    <circle className="halo" cx={x} cy={y} r="14" fill="rgba(153,195,83,.5)" />
                    <circle cx={x} cy={y} r="10" fill="rgba(153,195,83,.25)" />
                    <circle className="core" cx={x} cy={y} r="6" fill="#99C353" />
                    <text x={left ? x - 14 : x + 14} y={y - 12} textAnchor={left ? "end" : "start"}>{c.name} · {c.vehicles}</text>
                  </g>
                );
              })}
            </svg>
            <div className="legend"><span><i style={{ background: "var(--green)" }}></i>Live</span><span><i style={{ background: "rgba(255,255,255,.3)" }}></i>Coming soon</span></div>
          </div>
          <div>
            <div className="cities">
              {live.map(c => (
                <button key={c.slug} className={"city rv" + (sel === c.slug ? " sel" : "")} aria-pressed={sel === c.slug} onClick={() => selectCity(c.slug, "map")}>
                  <div><b>{c.name}</b><span>{c.state} · {c.routes.map((r, i) => <Fragment key={r.name}>{i > 0 && " / "}{r.areas ?? <Ph>Areas to confirm</Ph>}</Fragment>)}</span></div>
                  <div className="vc">{c.vehicles}<small>{c.vehicles === 1 ? "vehicle" : "vehicles"}</small></div>
                </button>
              ))}
            </div>
            <div className="soon-card rv">{content.settings.networkNote}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
