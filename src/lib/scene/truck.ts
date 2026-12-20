/* Sisdial e-trike drawing (3 ft × 5 ft display frame on the rear bed) and the display's ad rotation. */
import { loadMotion, motionNow } from "@/lib/motion";
import { esc } from "./util";

export type ScreenAd =
  | { kind: "logo"; src: string; name: string; label: string; background: string; glow: string; dark: boolean }
  | { kind: "text"; cls: string; small: string; strong: string; p: string; glow: string };

export type TruckApi = {
  el: HTMLDivElement;
  start(): void;
  stop(): void;
  off(): void;
  setMode(m: "multi" | "solo"): void;
  destroy(): void;
};

const SOLO: ScreenAd = { kind: "text", cls: "s-sale solo", small: "Only your ad", strong: "All evening.", p: "Your brand, every minute", glow: "#FF6FA3" };

/** One screen slide. Opacity and background share one style attribute (a second one would be ignored). */
function slideHTML(a: ScreenAd, tag: string, opacity: string) {
  return a.kind === "logo"
    ? `<div class="slide s-logo${a.dark ? " dark" : ""}" style="opacity:${opacity};background:${esc(a.background)}"><span class="tag">${tag}</span><img src="${esc(a.src)}" alt="${esc(a.name)}" decoding="async" fetchpriority="low"><p>Client campaign · ${esc(a.label)}</p></div>`
    : `<div class="slide ${a.cls}" style="opacity:${opacity}"><span class="tag">${tag}</span><small>${a.small}</small><strong>${a.strong}</strong><p>${a.p}</p></div>`;
}

let tid = 0;

/** Alloy wheel for the e-trike: tyre, five-spoke rim and hub. The spinning part has class "wheel". */
function wheel(cx: number, cy: number, r: number, p: string) {
  let spokes = "";
  for (let a = 0; a < 360; a += 72) spokes += `<path d="M${cx - r * 0.07} ${cy - r * 0.16} L${cx - r * 0.13} ${cy - r * 0.56} Q${cx} ${cy - r * 0.62} ${cx + r * 0.13} ${cy - r * 0.56} L${cx + r * 0.07} ${cy - r * 0.16} Z" fill="url(#${p}r)" transform="rotate(${a} ${cx} ${cy})"/>`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${p}t)"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="2"/>
  <g class="wheel"><circle cx="${cx}" cy="${cy}" r="${r * 0.66}" fill="#2A2E34"/><circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="#15181C"/>${spokes}
  <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="none" stroke="url(#${p}r)" stroke-width="3"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="url(#${p}r)" stroke="#2A2E34" stroke-width="2"/></g>
  <path d="M${cx - r * 0.8} ${cy - r * 0.35} A${r * 0.85} ${r * 0.85} 0 0 1 ${cx + r * 0.1} ${cy - r * 0.84}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3" stroke-linecap="round"/>`;
}

/** Hidden slides stay at a tiny opacity (not 0) so browsers paint them once, up front; Chrome counts later reveals from 0 as new LCP entries. */
const HIDDEN = "0.001";

/** Full truck markup, safe to render on the server (no DOM access). */
export function truckHTML(p: string, ads: ScreenAd[], { lights = true, on = true, banner = false } = {}) {
  const all = [...ads, SOLO];
  const slides = all.map((a, n) => slideHTML(a, n === ads.length ? "DEDICATED" : `AD ${String(n + 1).padStart(2, "0")}/10`, on && n === 0 ? "1" : HIDDEN)).join("");
  // Electric three-wheeler with a 3 ft × 5 ft display frame on the rear bed, side view facing right. Drawn on 640 × 520, cropped to 600 × 420.
  return `<div class="truck${lights ? " lights" : ""}${on ? " on" : ""}" style="--glow:${on ? all[0].glow : "transparent"}">
  <div class="spill"></div>
  <svg class="body" viewBox="40 96 600 420" aria-hidden="true">
    <defs>
      <linearGradient id="${p}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B424D"/><stop offset=".12" stop-color="#252A32"/><stop offset=".88" stop-color="#15181D"/><stop offset="1" stop-color="#0B0D10"/></linearGradient>
      <linearGradient id="${p}b" x1="0" x2="1"><stop offset="0" stop-color="#FFF3CF" stop-opacity=".5"/><stop offset=".4" stop-color="#FFF3CF" stop-opacity=".18"/><stop offset="1" stop-color="#FFF3CF" stop-opacity="0"/></linearGradient>
      <radialGradient id="${p}s"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset=".6" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA1AA"/><stop offset=".45" stop-color="#E9ECEF"/><stop offset="1" stop-color="#5D636B"/></linearGradient>
      <linearGradient id="${p}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7CCD2"/><stop offset=".5" stop-color="#F4F6F8"/><stop offset="1" stop-color="#7C838C"/></linearGradient>
      <linearGradient id="${p}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A525D"/><stop offset="1" stop-color="#1E2329"/></linearGradient>
      <radialGradient id="${p}t" cx=".45" cy=".42"><stop offset=".55" stop-color="#2B2E34"/><stop offset=".82" stop-color="#16181C"/><stop offset="1" stop-color="#050607"/></radialGradient>
      <radialGradient id="${p}r" cx=".4" cy=".35"><stop offset="0" stop-color="#F2F4F6"/><stop offset=".55" stop-color="#A7ADB5"/><stop offset="1" stop-color="#4C525A"/></radialGradient>
      <radialGradient id="${p}h"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".25" stop-color="#FFE9A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}rl"><stop offset="0" stop-color="#FF4A3D" stop-opacity=".9"/><stop offset="1" stop-color="#FF4A3D" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="330" cy="504" rx="300" ry="12" fill="url(#${p}s)"/>
    <path class="beam" d="M560 312 L1260 210 L1260 440 Z" fill="url(#${p}b)"/>
    <!-- display frame on the bed: removable banner by day, display by evening. The rear face shows the third side. -->
    <path d="M90 116 L62 128 V384 L90 392 Z" fill="#1C2026"/>
    <path class="rear" d="M86 126 L66 135 V378 L86 384 Z"/>
    <path class="rear-band" d="M86 126 L66 135 V218 L86 214 Z"/>
    <path d="M90 116 L62 128" stroke="#99C353" stroke-width="5" stroke-linecap="round"/>
    <rect x="86" y="104" width="192" height="12" rx="4" fill="#99C353"/><rect x="86" y="104" width="192" height="4" rx="2" fill="#fff" opacity=".35"/>
    <rect x="90" y="114" width="184" height="278" rx="6" fill="url(#${p}f)"/>
    <rect x="90.5" y="114.5" width="183" height="277" rx="6" fill="none" stroke="#4A525E" stroke-width="1.5"/>
    ${[124, 384].map(y => [100, 134, 168, 202, 236, 266].map(x => `<circle cx="${x}" cy="${y}" r="1.6" fill="#6B7380"/>`).join("")).join("")}
    <!-- rear bed, mudguard, tail lights -->
    <rect x="66" y="388" width="236" height="14" rx="3" fill="#4A525D"/><rect x="66" y="388" width="236" height="3" rx="1.5" fill="#fff" opacity=".35"/>
    <rect x="74" y="402" width="220" height="22" rx="3" fill="url(#${p}k)"/>
    <rect x="60" y="390" width="10" height="28" rx="3" fill="#5A1410"/><rect class="tl" x="60" y="390" width="10" height="28" rx="3" fill="#FF3B30"/>
    <circle class="tl" cx="64" cy="404" r="30" fill="url(#${p}rl)"/>
    <path d="M114 456 A60 60 0 0 1 230 440" fill="none" stroke="#353B44" stroke-width="11" stroke-linecap="round"/><path d="M118 448 A58 58 0 0 1 226 434" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
    <rect x="104" y="452" width="14" height="34" rx="2" fill="#2A2F36"/>
    <!-- seat with backrest -->
    <rect x="300" y="300" width="7" height="92" rx="3" fill="#3A414B"/>
    <rect x="292" y="290" width="26" height="70" rx="7" fill="#2F353E" stroke="#6B7380" stroke-width="1.5"/>
    <path d="M308 372 Q308 362 320 362 H392 Q404 362 404 374 V382 H308 Z" fill="#363C45" stroke="#6B7380" stroke-width="1.2"/><path d="M314 365 H390" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
    <!-- body under the seat, frame tubes, floorboard -->
    <path d="M302 384 H412 Q424 384 422 396 L416 428 H310 Z" fill="url(#${p}k)"/>
    <path d="M318 412 Q360 396 410 404" fill="none" stroke="#99C353" stroke-width="5" stroke-linecap="round"/>
    <use href="#sisdial-mark" x="326" y="388" width="18" height="20"/>
    <path d="M412 426 H470 Q492 426 500 404 L520 300" fill="none" stroke="#3A414B" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M412 422 H469 Q488 422 495 403 L514 302" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>
    <path d="M420 392 L512 316" fill="none" stroke="#3A414B" stroke-width="8" stroke-linecap="round"/><path d="M420 389 L510 314" stroke="#fff" stroke-opacity=".2" stroke-width="1.5"/>
    <rect x="404" y="418" width="98" height="11" rx="4" fill="#3A414B"/><rect x="404" y="418" width="98" height="3" rx="1.5" fill="#fff" opacity=".12"/>
    <!-- front fork, mudguard, headlamp, handlebar, mirrors -->
    <path d="M514 288 L562 452" stroke="url(#${p}m)" stroke-width="9" stroke-linecap="round"/>
    <path d="M522 286 L568 448" stroke="url(#${p}m)" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M512 430 A56 56 0 0 1 614 424" fill="none" stroke="#353B44" stroke-width="9" stroke-linecap="round"/><path d="M516 424 A54 54 0 0 1 610 418" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
    <path d="M518 284 L500 258 L468 250" fill="none" stroke="#4A525D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="456" y="245" width="18" height="10" rx="4" fill="#2A2E34"/>
    <path d="M482 252 L468 212" stroke="#6B7380" stroke-width="3"/><ellipse cx="462" cy="204" rx="14" ry="9" fill="#4A525D" stroke="#8A929C" transform="rotate(-18 462 204)"/>
    <rect x="512" y="266" width="24" height="14" rx="3" fill="#0B0D10" stroke="#3A404A"/>
    <circle cx="546" cy="316" r="19" fill="url(#${p}c)"/>
    <circle cx="546" cy="316" r="14" fill="#E9E4D2"/>
    <circle class="hl" cx="546" cy="316" r="14" fill="#FFFBEA"/>
    <circle class="hl" cx="552" cy="316" r="52" fill="url(#${p}h)"/>
    <rect x="530" y="344" width="10" height="6" rx="2" fill="#F2A33A"/>
    ${wheel(170, 452, 50, p)}${wheel(564, 452, 50, p)}
  </svg>
  <div class="screen">${slides}</div>${banner ? `<div class="banner"><i class="bn-band"><svg viewBox="0 0 100 112" aria-hidden="true"><use href="#sisdial-mark"/></svg></i><small>Static banner</small><strong>Your brand here.</strong><p>3 ft × 5 ft on 3 sides</p><em>3 hours a day</em></div>` : ""}<div class="glass"></div></div>`;
}

export function makeTruck(host: HTMLElement, ads: ScreenAd[], { lights = true, on = true, banner = false, reduce = false } = {}): TruckApi {
  loadMotion().catch(() => {});
  // Adopt server-rendered markup when present; otherwise draw it now.
  const adopted = !!host.querySelector(".truck");
  if (!adopted) host.insertAdjacentHTML("beforeend", truckHTML("t" + (++tid), ads, { lights, on, banner }));
  const el = host.querySelector<HTMLDivElement>(".truck")!;
  const screen = el.querySelector<HTMLDivElement>(".screen")!;
  const all = [...ads, SOLO];
  const slides = [...screen.querySelectorAll<HTMLDivElement>(".slide")];
  let i = -1, shown = on ? 0 : -1, timer: ReturnType<typeof setInterval> | null = null, mode: "multi" | "solo" = "multi";
  function show(n: number) {
    slides.forEach(s => (s.style.opacity = HIDDEN));
    const s = slides[n]; s.style.opacity = "1"; shown = n;
    el.style.setProperty("--glow", all[n].glow);
    const m = motionNow();
    if (!reduce && m) m.gsap.fromTo(s, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power2.out" });
  }
  const next = () => { i = (i + 1) % ads.length; show(i); };
  if (on) i = 0;
  const api: TruckApi = {
    el,
    start() { if (timer || mode !== "multi") return; if (shown < 0) next(); el.classList.add("on"); if (!reduce) timer = setInterval(next, 2800); },
    stop() { if (timer) clearInterval(timer); timer = null; },
    off() { api.stop(); shown = -1; slides.forEach(s => (s.style.opacity = HIDDEN)); el.classList.remove("on"); },
    setMode(m) {
      if (m === mode) return; mode = m; api.stop();
      if (m === "solo") { el.classList.add("on"); show(ads.length); } else api.start();
    },
    destroy() { api.stop(); if (!adopted) el.remove(); },
  };
  if (on) api.start();
  return api;
}

/** The screen playlist: Sisdial's own slot, up to 8 client logos, and one classified ad (10 slots, as sold). */
export function screenAds(clients: { name: string; sector: string; logo: { src: string }; onScreens: boolean; screenBackground: string; glow: string; darkScreen: boolean }[]): ScreenAd[] {
  const logos: ScreenAd[] = clients.filter(c => c.onScreens).slice(0, 8).map(c => ({
    kind: "logo", src: c.logo.src, name: c.name, label: c.sector, background: c.screenBackground, glow: c.glow, dark: c.darkScreen,
  }));
  const brand: ScreenAd = { kind: "text", cls: "s-brand", small: "Sisdial · ad slot", strong: "Your brand<br>here.", p: "30 s · 60 plays a night", glow: "#99C353" };
  const classified: ScreenAd = { kind: "text", cls: "s-tolet", small: "Classifieds", strong: "To-let 2BHK", p: "Siripuram · call 90000 00000", glow: "#3FC1C9" };
  return [brand, ...logos.slice(0, 3), classified, ...logos.slice(3)];
}
