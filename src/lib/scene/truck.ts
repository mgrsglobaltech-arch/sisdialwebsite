/* Truck drawing and LED-screen ad rotation. Ported from the approved demo (demo/src/app.js). Client-side only. */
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

function wheel(cx: number, p: string) {
  let lugs = ""; for (let a = 0; a < 360; a += 60) lugs += `<circle cx="${cx}" cy="342" r="3.2" fill="#3A3F46" transform="rotate(${a} ${cx} 360)"/>`;
  let spokes = ""; for (let a = 0; a < 360; a += 36) spokes += `<rect x="${cx - 1.5}" y="328" width="3" height="18" rx="1.5" fill="#6E747C" transform="rotate(${a} ${cx} 360)"/>`;
  return `<circle cx="${cx}" cy="360" r="57" fill="url(#${p}t)"/>
  <circle cx="${cx}" cy="360" r="57" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="2"/>
  <g class="wheel"><circle cx="${cx}" cy="360" r="45" fill="none" stroke="#1A1C20" stroke-width="5" stroke-dasharray="3 5"/>
  <circle cx="${cx}" cy="360" r="34" fill="url(#${p}r)"/>${spokes}
  <circle cx="${cx}" cy="360" r="34" fill="none" stroke="#2A2E34" stroke-width="2"/>${lugs}
  <circle cx="${cx}" cy="360" r="9" fill="url(#${p}r)" stroke="#2A2E34" stroke-width="2"/></g>
  <path d="M${cx - 44} 342 A48 48 0 0 1 ${cx + 10} 313" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>`;
}
function rivets(y: number) { let h = ""; for (let x = 30; x < 600; x += 28) h += `<circle cx="${x}" cy="${y}" r="1.8" fill="#6B7380"/>`; return h; }

/** Hidden slides stay at a tiny opacity (not 0) so browsers paint them once, up front; Chrome counts later reveals from 0 as new LCP entries. */
const HIDDEN = "0.001";

/** Full truck markup, safe to render on the server (no DOM access). */
export function truckHTML(p: string, ads: ScreenAd[], { lights = true, on = true, banner = false } = {}) {
  const all = [...ads, SOLO];
  const slides = all.map((a, n) => slideHTML(a, n === ads.length ? "DEDICATED" : `AD ${String(n + 1).padStart(2, "0")}/10`, on && n === 0 ? "1" : HIDDEN)).join("");
  return `<div class="truck${lights ? " lights" : ""}${on ? " on" : ""}" style="--glow:${on ? all[0].glow : "transparent"}">
  <div class="spill"></div>
  <svg class="body" viewBox="0 0 900 420" aria-hidden="true">
    <defs>
      <linearGradient id="${p}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9DAD4"/><stop offset=".35" stop-color="#F7F7F3"/><stop offset=".8" stop-color="#E4E5DF"/><stop offset="1" stop-color="#B9BCB5"/></linearGradient>
      <linearGradient id="${p}cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
      <linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A6678"/><stop offset=".45" stop-color="#151A22"/><stop offset=".7" stop-color="#0B0E13"/><stop offset="1" stop-color="#2C3542"/></linearGradient>
      <linearGradient id="${p}gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}b" x1="0" x2="1"><stop offset="0" stop-color="#FFF3CF" stop-opacity=".5"/><stop offset=".4" stop-color="#FFF3CF" stop-opacity=".18"/><stop offset="1" stop-color="#FFF3CF" stop-opacity="0"/></linearGradient>
      <radialGradient id="${p}s"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset=".6" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}x" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B424D"/><stop offset=".08" stop-color="#252A32"/><stop offset=".92" stop-color="#15181D"/><stop offset="1" stop-color="#0B0D10"/></linearGradient>
      <linearGradient id="${p}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA1AA"/><stop offset=".45" stop-color="#E9ECEF"/><stop offset="1" stop-color="#5D636B"/></linearGradient>
      <radialGradient id="${p}t" cx=".45" cy=".42"><stop offset=".55" stop-color="#2B2E34"/><stop offset=".82" stop-color="#16181C"/><stop offset="1" stop-color="#050607"/></radialGradient>
      <radialGradient id="${p}r" cx=".4" cy=".35"><stop offset="0" stop-color="#F2F4F6"/><stop offset=".55" stop-color="#A7ADB5"/><stop offset="1" stop-color="#4C525A"/></radialGradient>
      <radialGradient id="${p}h"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".25" stop-color="#FFE9A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}rl"><stop offset="0" stop-color="#FF4A3D" stop-opacity=".9"/><stop offset="1" stop-color="#FF4A3D" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="450" cy="414" rx="480" ry="16" fill="url(#${p}s)"/>
    <path class="beam" d="M884 240 L1600 140 L1600 380 Z" fill="url(#${p}b)"/>
    <rect x="18" y="26" width="590" height="306" rx="14" fill="url(#${p}x)"/>
    <rect x="18.5" y="26.5" width="589" height="305" rx="14" fill="none" stroke="#4A525E" stroke-width="1.5"/>
    <path d="M34 28 H592" stroke="#B9CCE6" stroke-opacity=".45" stroke-width="1.5"/>
    ${rivets(39)}${rivets(320)}
    <rect x="30" y="18" width="566" height="9" rx="4.5" fill="#99C353"/><rect x="30" y="18" width="566" height="3" rx="1.5" fill="#fff" opacity=".35"/>
    <rect x="9" y="282" width="11" height="34" rx="3" fill="#5A1410"/><rect class="tl" x="9" y="282" width="11" height="34" rx="3" fill="#FF3B30"/>
    <circle class="tl" cx="14" cy="299" r="34" fill="url(#${p}rl)"/>
    <rect x="12" y="330" width="872" height="22" rx="6" fill="#0D0F12"/>
    <rect x="410" y="350" width="120" height="26" rx="10" fill="url(#${p}m)" opacity=".42"/>
    <rect x="418" y="355" width="104" height="1.5" fill="#fff" opacity=".25"/>
    <path d="M620 330 V128 Q620 112 636 112 H752 Q766 112 774 124 L838 214 Q842 220 852 222 L872 226 Q886 229 886 244 V318 Q886 330 874 330 Z" fill="url(#${p}c)"/>
    <path d="M620 330 V128 Q620 112 636 112 H752 Q766 112 774 124 L838 214 Q842 220 852 222 L872 226 Q886 229 886 244 V318 Q886 330 874 330 Z" fill="url(#${p}cv)"/>
    <path d="M636 113 H752 Q764 113 772 124" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
    <path d="M640 132 H748 Q756 132 761 139 L812 212 H640 Z" fill="url(#${p}g)"/>
    <path d="M640 132 H748 Q756 132 761 139 L812 212 H640 Z" fill="none" stroke="#0A0C10" stroke-width="3"/>
    <path d="M708 136 H736 L690 210 H662 Z" fill="url(#${p}gl)"/>
    <path d="M744 136 H752 L708 210 H700 Z" fill="#fff" opacity=".07"/>
    <rect x="652" y="190" width="40" height="3" rx="1.5" fill="#99C353" opacity=".35"/>
    <path d="M622 226 H848" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>
    <rect x="620" y="262" width="266" height="13" fill="#99C353"/><rect x="620" y="262" width="266" height="3" fill="#fff" opacity=".35"/><rect x="620" y="275" width="266" height="5" fill="#4E5157"/>
    <path d="M702 216 V326" stroke="#9A9D96" stroke-width="1.5"/><path d="M704 216 V326" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>
    <rect x="714" y="234" width="26" height="6" rx="3" fill="url(#${p}m)"/>
    <use href="#sisdial-mark" x="636" y="222" width="34" height="38"/>
    <path d="M808 170 Q800 168 798 176 L798 190" fill="none" stroke="#1B1F25" stroke-width="3"/>
    <rect x="788" y="160" width="12" height="38" rx="4" fill="#1B1F25"/><rect x="790" y="163" width="3" height="32" rx="1.5" fill="#fff" opacity=".18"/>
    <path d="M705 330 A64 64 0 0 1 819 330 Z" fill="#07080A"/>
    <g opacity=".75">${[0,1,2,3,4].map(i=>`<rect x="876" y="${266+i*8}" width="9" height="4" rx="1.5" fill="#2A2E34"/>`).join("")}</g>
    <rect x="868" y="234" width="18" height="22" rx="5" fill="#E9E4D2"/>
    <rect class="hl" x="868" y="234" width="18" height="22" rx="5" fill="#FFFBEA"/>
    <circle class="hl" cx="880" cy="245" r="46" fill="url(#${p}h)"/>
    <rect x="846" y="288" width="10" height="7" rx="2" fill="#F2A33A"/>
    <rect x="840" y="310" width="56" height="20" rx="6" fill="url(#${p}m)"/>
    <rect x="690" y="318" width="44" height="7" rx="2" fill="#2A2E34"/>
    ${wheel(150, p)}${wheel(275, p)}${wheel(762, p)}
  </svg>
  <div class="screen">${slides}</div>${banner ? `<div class="banner"><small>DAYTIME · STATIC BANNER</small><strong>Your banner.<br>All day.</strong><p>One client · 25 days</p></div>` : ""}<div class="glass"></div></div>`;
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
