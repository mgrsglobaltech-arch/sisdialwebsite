(() => {
"use strict";
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger);
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (!REDUCE && window.Lenis) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  if (id.length < 2) return;
  const t = $(id); if (!t) return;
  e.preventDefault();
  $("#mm").classList.remove("open");
  $(".menu-btn").setAttribute("aria-expanded", "false");
  lenis ? lenis.scrollTo(t, { offset: -70, duration: 1.4 }) : t.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth" });
}));

/* ---------------- Nav ---------------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$(".menu-btn").addEventListener("click", e => {
  const open = $("#mm").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", String(open));
});

/* ---------------- Seeded random ---------------- */
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

/* ---------------- Skyline ---------------- */
function skyline(seed) {
  const r = rng(seed); let x = 0, back = "", front = "", wins = "";
  while (x < 1600) { const w = 50 + r() * 90, h = 120 + r() * 230; back += `<rect class="bb" x="${x}" y="${400 - h}" width="${w}" height="${h}"/>`; x += w + 4; }
  x = -20;
  while (x < 1600) {
    const w = 40 + r() * 80, h = 70 + r() * 180, y = 400 - h;
    front += `<rect class="bf" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if (r() > .7) front += `<rect class="bf" x="${x + w / 2 - 2}" y="${y - 26}" width="4" height="26"/>`;
    for (let wy = y + 12; wy < 392; wy += 16) for (let wx = x + 8; wx < x + w - 10; wx += 13)
      if (r() > .62) wins += `<rect class="win${r() > .86 ? " g" : ""}" x="${wx}" y="${wy}" width="6" height="8"/>`;
    x += w + 2;
  }
  return `<svg class="skysvg" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="gb">${back}</g><g class="gf">${front}${wins}</g></svg>`;
}
const skyCSS = document.createElement("style");
skyCSS.textContent = `.skysvg .bb{fill:var(--bb,#141A24)}.skysvg .bf{fill:var(--bf,#0D1118)}.skysvg .win{fill:#F6D58E;opacity:var(--wo,.75)}.skysvg .win.g{fill:#99C353}`;
document.head.appendChild(skyCSS);
$("#skyline").innerHTML = skyline(7);
$("#d2nCity").innerHTML = skyline(19);


/* ---------------- Hero depth: bokeh, street lamps, pointer parallax ---------------- */
{
  const r = rng(11); let h = "";
  const cols = ["#FFC979", "#FFB45E", "#FF6B5E", "#99C353", "#FFFFFF", "#7FD3FF"];
  for (let i = 0; i < 22; i++) {
    const sz = 6 + r() * 26, c = cols[Math.floor(r() * cols.length)];
    h += `<i style="left:${r() * 100}%;top:${42 + r() * 34}%;width:${sz}px;height:${sz}px;background:radial-gradient(circle,${c} 0,${c}aa 40%,transparent 70%);opacity:${.25 + r() * .45};filter:blur(${1 + r() * 3}px);--d:${3 + r() * 5}s;--dl:-${r() * 5}s"></i>`;
  }
  $("#bokeh").innerHTML = h;
  const lamp = x => `<svg viewBox="0 0 140 320" style="left:${x}px"><defs>
    <radialGradient id="lg${x}"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".95"/><stop offset=".35" stop-color="#FFB45E" stop-opacity=".35"/><stop offset="1" stop-color="#FFB45E" stop-opacity="0"/></radialGradient>
    <linearGradient id="lc${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient></defs>
    <path d="M34 34 L-30 330 L110 330 Z" fill="url(#lc${x})"/>
    <rect x="104" y="30" width="5" height="290" fill="#1C2129"/><rect x="104" y="30" width="1.5" height="290" fill="#5B6573" opacity=".6"/>
    <path d="M106 34 Q106 18 88 18 H46" fill="none" stroke="#1C2129" stroke-width="5"/>
    <rect x="22" y="14" width="30" height="10" rx="5" fill="#2A303A"/><rect x="26" y="22" width="22" height="4" rx="2" fill="#FFF1D6"/>
    <circle cx="37" cy="26" r="46" fill="url(#lg${x})"/>
    <ellipse cx="40" cy="332" rx="90" ry="10" fill="#FFB45E" opacity=".12"/></svg>`;
  let t = ""; for (let x = 0; x < innerWidth + 1000; x += 460) t += lamp(x);
  $("#lamps .track").innerHTML = t;
  if (!REDUCE && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    const layers = [[".stars", 6], ["#skyline .gb", 10], ["#skyline .gf", 18], ["#bokeh", 28], ["#lamps", 22]]
      .map(([sel, k]) => [$(sel), k]).filter(([e]) => e)
      .map(([e, k]) => [gsap.quickTo(e, "x", { duration: 1.2, ease: "power3.out" }), gsap.quickTo(e, "y", { duration: 1.2, ease: "power3.out" }), k]);
    $(".hero").addEventListener("pointermove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      layers.forEach(([qx, qy, k]) => { qx(-x * k); qy(-y * k * .5); });
    });
  }
}

/* ---------------- Trails ---------------- */
{
  const r = rng(3); let h = "";
  for (let i = 0; i < 9; i++) {
    const red = r() > .5;
    h += `<span class="trail" style="top:${8 + r() * 84}%;width:${80 + r() * 200}px;background:linear-gradient(90deg,transparent,${red ? "#FF4D4D" : "#FFF1C9"});animation-duration:${1.4 + r() * 2.2}s;animation-delay:-${r() * 3}s"></span>`;
  }
  $("#trails").innerHTML = h;
}

/* ---------------- Truck ---------------- */
let tid = 0;
const LG = k => (window.__LOGOS__ || {})["client-logos/" + k] || "";
const ADS = [
  { cls: "s-brand", small: "Sisdial · ad slot", strong: "Your brand<br>here.", p: "30 s · 60 plays a night", glow: "#99C353" },
  { logo: "south-india-shopping-mall.png", bg: "#fff", glow: "#2E7BD6", p: "Shopping mall" },
  { logo: "wonderla.png", bg: "radial-gradient(circle at 50% 40%,#2B2BC4,#10107A)", glow: "#FFD400", p: "Amusement park", dark: 1 },
  { logo: "value-zone.png", bg: "#fff", glow: "#E30613", p: "Hyper mart" },
  { cls: "s-tolet", small: "Classifieds", strong: "To-let 2BHK", p: "Siripuram · call 90000 00000", glow: "#3FC1C9" },
  { logo: "rs-brothers.png", bg: "#ED1B24", glow: "#ED1B24", p: "Shopping mall", dark: 1 },
  { logo: "klm-fashion-mall.png", bg: "#050505", glow: "#FF2D9B", p: "Fashion mall", dark: 1 },
  { logo: "kisan-fashion-mall.png", bg: "#fff", glow: "#E83E6C", p: "Fashion mall" },
  { logo: "chandana.png", bg: "#fff", glow: "#7A2BD6", p: "Shopping mall" },
  { logo: "dress-circle.png", bg: "#fff", glow: "#B01F8E", p: "Shopping mall" },
];
ADS.forEach((a, i) => a.tag = `AD ${String(i + 1).padStart(2, "0")}/10`);
const SOLO = { cls: "s-sale solo", tag: "DEDICATED", small: "Only your ad", strong: "All evening.", p: "Your brand, every minute", glow: "#FF6FA3" };
const slideHTML = a => a.logo
  ? `<div class="slide s-logo${a.dark ? " dark" : ""}" style="background:${a.bg}"><span class="tag">${a.tag}</span><img src="${LG(a.logo)}" alt=""><p>Client campaign · ${a.p}</p></div>`
  : `<div class="slide ${a.cls}"><span class="tag">${a.tag}</span><small>${a.small}</small><strong>${a.strong}</strong><p>${a.p}</p></div>`;
function wheel(cx, p) {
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
function rivets(y) { let h = ""; for (let x = 30; x < 600; x += 28) h += `<circle cx="${x}" cy="${y}" r="1.8" fill="#6B7380"/>`; return h; }
function makeTruck(host, { lights = true, on = true, banner = false } = {}) {
  const p = "t" + (++tid);
  const el = document.createElement("div");
  el.className = "truck" + (lights ? " lights" : "") + (on ? " on" : "");
  el.innerHTML = `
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
    <use href="#mark" x="636" y="222" width="34" height="38"/>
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
  <div class="screen"></div>${banner ? `<div class="banner"><small>DAYTIME · STATIC BANNER</small><strong>Your banner.<br>All day.</strong><p>One client · 25 days</p></div>` : ""}<div class="glass"></div>`;
  host.appendChild(el);
  const screen = $(".screen", el);
  screen.innerHTML = [...ADS, SOLO].map(slideHTML).join("");
  const slides = $$(".slide", screen);
  let i = -1, timer = null, mode = "multi";
  function show(n) {
    slides.forEach(s => s.style.opacity = 0);
    const s = slides[n]; s.style.opacity = 1;
    el.style.setProperty("--glow", (n === ADS.length ? SOLO : ADS[n]).glow);
    if (!REDUCE) gsap.fromTo(s, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: .55, ease: "power2.out" });
  }
  function next() { i = (i + 1) % ADS.length; show(i); }
  const api = {
    el,
    start() { if (timer || mode !== "multi") return; next(); if (!REDUCE) timer = setInterval(next, 2800); },
    stop() { clearInterval(timer); timer = null; },
    off() { api.stop(); slides.forEach(s => s.style.opacity = 0); el.classList.remove("on"); },
    setMode(m) {
      if (m === mode) return; mode = m; api.stop();
      if (m === "solo") { el.classList.add("on"); show(ADS.length); } else { api.start(); }
    },
  };
  if (on) api.start();
  return api;
}

/* ---------------- Hero ---------------- */
const heroTruck = makeTruck($("#heroTruck"));
function countUp(el, to, dur = 1.6) {
  const pre = el.dataset.prefix || "", o = { v: 0 };
  if (REDUCE) { el.textContent = pre + to; return; }
  gsap.to(o, { v: to, duration: dur, ease: "power2.out", onUpdate: () => el.textContent = pre + Math.round(o.v) });
}
gsap.set(".bigword", { xPercent: -50, yPercent: -50 });
gsap.set("#heroTruck", { xPercent: -50 });

function intro() {
  const tl = gsap.timeline();
  if (REDUCE) { $(".loader").remove(); $$(".hero-stats [data-count]").forEach(b => countUp(b, +b.dataset.count)); return; }
  const pc = { v: 0 };
  tl.to(".loader .bar i", { scaleX: 1, duration: 1.1, ease: "power2.inOut" })
    .to(pc, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => $(".loader .pct").textContent = Math.round(pc.v) }, "<")
    .to(".loader .mk", { scale: .6, opacity: 0, duration: .4, ease: "power2.in" })
    .to(".loader", { yPercent: -100, duration: .8, ease: "power4.inOut" }, "-=.1")
    .add(() => $(".loader").remove())
    .from(".bigword", { opacity: 0, scale: 1.15, duration: 1.6, ease: "power3.out" }, "-=.5")
    .from(".hero h1 .line>span", { yPercent: 110, duration: 1.1, stagger: .12, ease: "power4.out" }, "<.1")
    .from(".hero .badge, .hero .lede, .hero .ctas", { y: 24, opacity: 0, duration: .8, stagger: .1, ease: "power3.out" }, "<.3")
    .from("#heroTruck", { x: () => -innerWidth * 1.1, duration: 2.2, ease: "power3.out" }, "<-.4")
    .from(".skyline", { y: 60, opacity: 0, duration: 1.4, ease: "power3.out" }, "<")
    .add(() => $$(".hero-stats [data-count]").forEach(b => countUp(b, +b.dataset.count)), "-=1.2")
    .from(".hero-stats .stat", { y: 20, opacity: 0, stagger: .08, duration: .6 }, "<");
}
addEventListener("load", intro);

if (!REDUCE) {
  gsap.to(".bigword", { x: () => -innerWidth * .25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to("#heroTruck", { x: () => innerWidth * .35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-copy", { y: -80, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
}

/* ---------------- Day to night ---------------- */
{
  const sec = $(".d2n");
  const truck = makeTruck($("#d2nTruck"), { lights: false, on: false, banner: true });
  truck.el.classList.add("parked");
  const ban = $(".banner", truck.el); ban.style.opacity = 1;
  const steps = $$(".d2n .step"), bars = $$(".d2n .progress b");
  const city = $("#d2nCity");
  const lerpC = (a, b, t) => gsap.utils.interpolate(a, b, t);
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let cur = -1, night = null;
  function render(p) {
    const n = ss(.3, .55, p);
    $(".d2n .sky.night").style.opacity = n;
    $(".d2n .sun").style.transform = `translateY(${ss(0, .5, p) * 70}vh)`;
    $(".d2n .sun").style.opacity = 1 - ss(.3, .48, p);
    $(".d2n .moon").style.transform = `translateY(${-ss(.38, .7, p) * 92}vh)`;
    city.style.setProperty("--bb", lerpC("#BCC6CC", "#151B25", n));
    city.style.setProperty("--bf", lerpC("#A3AEB6", "#0E1219", n));
    city.style.setProperty("--wo", ss(.38, .6, p) * .85);
    $(".d2n .ground").style.background = lerpC("#8E959C", "#22262C", n);
    ban.style.opacity = 1 - ss(.38, .44, p);
    const h = p < .44 ? 9 + (p / .44) * 9 : 18 + (p - .44) / .56 * 4, hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 5) * 5;
    $("#clock").textContent = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
    const isNight = p >= .44;
    if (isNight !== night) {
      night = isNight; sec.classList.toggle("is-night", isNight);
      truck.el.classList.toggle("lights", isNight);
      if (isNight) { truck.el.classList.add("on"); truck.start(); } else truck.off();
    }
    if (isNight) truck.setMode(p > .72 ? "solo" : "multi");
    const idx = p < .4 ? 0 : p < .72 ? 1 : 2;
    if (idx !== cur) {
      if (cur >= 0) gsap.to(steps[cur], { opacity: 0, y: -24, duration: .4 });
      gsap.fromTo(steps[idx], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" });
      cur = idx;
    }
    bars.forEach((b, i) => b.style.transform = `scaleX(${Math.min(1, Math.max(0, (p - i / 3) * 3))})`);
  }
  ScrollTrigger.create({ trigger: sec, start: "top top", end: "bottom bottom", scrub: true, onUpdate: s => render(s.progress) });
  render(0);
}

/* ---------------- Packages slider ---------------- */
{
  const P = '<span class="ph">[PRICE]</span>';
  const PK = [
    { word: "DAYTIME", name: "Static Banner", slot: "Daytime · printed banner", desc: "One client's banner on the vehicle, on its routes all day.", chips: ["25 days only"], from: "Fixed price", amt: P, unit: "for 25 days", list: [], gift: "", accent: "#F2C14E", bg: "#16120A" },
    { word: "SHARED", name: "Multi-Ads", slot: "Evening · LED screen", desc: "Up to 10 brands share the screen. Each 30-second ad plays 60 times a day.", chips: ["15 days", "25 days"], from: "From", amt: "₹1,000", unit: "per vehicle, per day", list: ["15 days · <b>₹15,000</b>", "25 days · <b>₹25,000</b>"], gift: "+ Free ad video on 25 days", accent: "#99C353", bg: "#0E1409" },
    { word: "SOLO", name: "Dedicated", slot: "Evening · LED screen", desc: "Only your ad on the screen, all evening. City prices may vary; local offers shown in the app.", chips: ["Any number of days"], from: "From", amt: "₹10,000", unit: "per vehicle, per day", list: [], gift: "", accent: "#FF6FA3", bg: "#16080F" },
    { word: "CLASSIFIEDS", name: "Classifieds", slot: "Evening · shared rotation", desc: "Bike or car for sale, to-let, rentals, plots and ventures. Plays in the shared rotation.", chips: ["5 + 1 days", "6th day free"], from: "Fixed price", amt: P, unit: "for 5 + 1 days", list: [], gift: "6th day free", accent: "#3FC1C9", bg: "#05141A" },
  ];
  const sec = $("#packages"), tabs = $("#pkTabs"), bsList = $$("#bigscreen .bs");
  const GRID = ["south-india-shopping-mall.png", "wonderla.png", "value-zone.png", "rs-brothers.png", "klm-fashion-mall.png", "kisan-fashion-mall.png", "cmr.png", "sri-vaibhavam.png", "chandana.png"];
  $("#multiGrid").innerHTML = GRID.map(k => `<i class="lg"><img src="${LG(k)}" alt=""></i>`).join("") + "<i class=\"you\">Your<br>ad</i><p>10 brands · 1 screen · 60 plays each</p>";
  const tiles = $$("#multiGrid i"); let ti = 0;
  setInterval(() => { tiles.forEach(t => t.classList.remove("on")); tiles[ti++ % 10].classList.add("on"); }, REDUCE ? 1e9 : 650);
  tabs.innerHTML = PK.map((p, i) => `<button role="tab" aria-selected="false" data-i="${i}">${p.name}</button>`).join("");
  let idx = -1;
  function go(n, dir = 1) {
    n = (n + PK.length) % PK.length; if (n === idx) return;
    const p = PK[n]; idx = n;
    sec.style.setProperty("--accent", p.accent); sec.style.setProperty("--pk-bg", p.bg);
    $$("button", tabs).forEach((b, i) => b.setAttribute("aria-selected", String(i === n)));
    const fill = () => {
      $("#pkNum").textContent = `0${n + 1} / 0${PK.length}`;
      $("#pkName").textContent = p.name; $("#pkSlot").textContent = p.slot; $("#pkDesc").textContent = p.desc;
      $("#pkChips").innerHTML = p.chips.map(c => `<span>${c}</span>`).join("");
      $("#pkFrom").textContent = p.from; $("#pkAmt").innerHTML = p.amt; $("#pkUnit").textContent = p.unit;
      $("#pkList").innerHTML = p.list.map(l => `<li>${l}</li>`).join("");
      $("#pkGift").textContent = p.gift; $("#pkGift").style.display = p.gift ? "" : "none";
      $("#pkWord").textContent = p.word;
      bsList.forEach((b, i) => b.classList.toggle("active", i === n));
    };
    if (REDUCE) return fill();
    const tl = gsap.timeline();
    tl.to(".pk .info > *, .pk .price > *", { y: -18 * dir, opacity: 0, duration: .25, stagger: .02, ease: "power2.in" })
      .to("#pkWord", { xPercent: -50 - 12 * dir, opacity: 0, duration: .3 }, 0)
      .to("#bigscreen", { rotationY: 60 * dir, opacity: .2, duration: .35, ease: "power2.in" }, 0)
      .add(fill)
      .fromTo("#bigscreen", { rotationY: -70 * dir }, { rotationY: innerWidth < 900 ? -8 : -16, opacity: 1, duration: .9, ease: "power3.out" })
      .fromTo("#pkWord", { xPercent: -50 + 12 * dir }, { xPercent: -50, opacity: 1, duration: .9, ease: "power3.out" }, "<")
      .fromTo(".pk .info > *, .pk .price > *", { y: 22 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .04, ease: "power3.out" }, "<.1");
  }
  gsap.set("#pkWord", { xPercent: -50, yPercent: -50 });
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i, +b.dataset.i > idx ? 1 : -1); });
  $("#pkPrev").onclick = () => go(idx - 1, -1); $("#pkNext").onclick = () => go(idx + 1, 1);
  sec.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(idx + 1, 1); if (e.key === "ArrowLeft") go(idx - 1, -1); });
  let sx = null; const st = $(".pk .stagewrap");
  st.addEventListener("pointerdown", e => sx = e.clientX);
  st.addEventListener("pointerup", e => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 40) go(idx + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); sx = null; });
  gsap.set("#bigscreen", { rotationY: -16, rotationX: 6, transformPerspective: 1400 });
  go(1);
}

/* ---------------- Backpacks (hologram fan in a 2x2 ft transparent case) ---------------- */
{
  const stage = $("#bpStage");
  const body = (n, tone) => `<svg viewBox="0 0 260 560" aria-hidden="true">
    <defs>
      <linearGradient id="sk${n}" x1="0" x2="1"><stop offset="0" stop-color="${tone[0]}"/><stop offset=".55" stop-color="${tone[1]}"/><stop offset="1" stop-color="${tone[0]}"/></linearGradient>
      <linearGradient id="hr${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E241C"/><stop offset="1" stop-color="#120D0A"/></linearGradient>
      <linearGradient id="sh${n}" x1="0" x2="1"><stop offset="0" stop-color="#1B1F25"/><stop offset=".5" stop-color="#363D47"/><stop offset="1" stop-color="#1B1F25"/></linearGradient>
      <linearGradient id="dn${n}" x1="0" x2="1"><stop offset="0" stop-color="#1A2436"/><stop offset=".5" stop-color="#34466A"/><stop offset="1" stop-color="#1A2436"/></linearGradient>
      <radialGradient id="gs${n}"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="130" cy="540" rx="92" ry="12" fill="url(#gs${n})"/>
    <g class="leg"><path d="M74 300 L128 300 L124 512 Q110 518 94 512 Z" fill="url(#dn${n})"/><path d="M100 330 L104 500" stroke="rgba(255,255,255,.06)" stroke-width="3"/>
      <path d="M88 508 Q86 534 98 538 L128 538 Q134 530 126 508 Z" fill="#ECECE8"/><rect x="86" y="532" width="44" height="7" rx="3" fill="#B9B9B3"/></g>
    <g class="leg b"><path d="M132 300 L186 300 L166 512 Q150 518 136 512 Z" fill="url(#dn${n})"/><path d="M158 330 L154 500" stroke="rgba(255,255,255,.06)" stroke-width="3"/>
      <path d="M134 508 Q132 534 144 538 L174 538 Q180 530 172 508 Z" fill="#ECECE8"/><rect x="132" y="532" width="44" height="7" rx="3" fill="#B9B9B3"/></g>
    <path d="M70 292 L190 292 L192 312 L68 312 Z" fill="#141820"/>
    <g class="arm"><path d="M60 132 Q64 116 82 120 L86 198 L58 200 Z" fill="url(#sh${n})"/>
      <path d="M60 196 L84 196 L80 304 Q78 320 70 322 Q60 318 61 302 Z" fill="url(#sk${n})"/><ellipse cx="70" cy="328" rx="10" ry="15" fill="${tone[1]}"/></g>
    <g class="arm b"><path d="M200 132 Q196 116 178 120 L174 198 L202 200 Z" fill="url(#sh${n})"/>
      <path d="M200 196 L176 196 L180 304 Q182 320 190 322 Q200 318 199 302 Z" fill="url(#sk${n})"/><ellipse cx="190" cy="328" rx="10" ry="15" fill="${tone[1]}"/></g>
    <path d="M66 132 Q74 110 114 104 L146 104 Q186 110 194 132 L196 214 Q198 256 192 300 L68 300 Q62 256 64 214 Z" fill="url(#sh${n})"/>
    <path d="M96 150 Q100 220 92 290 M168 150 Q162 220 170 290" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none"/>
    <path d="M116 88 L144 88 L146 108 Q130 116 114 108 Z" fill="url(#sk${n})"/>
    <path d="M112 104 Q130 116 148 104" stroke="#14181D" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="99" cy="66" rx="6" ry="10" fill="${tone[1]}"/><ellipse cx="161" cy="66" rx="6" ry="10" fill="${tone[1]}"/>
    <ellipse cx="130" cy="60" rx="31" ry="37" fill="url(#hr${n})"/>
    <path d="M108 40 Q130 26 152 40" stroke="rgba(255,255,255,.08)" stroke-width="4" fill="none"/>
    <path d="M100 104 L114 102 L118 128 L104 130 Z M160 104 L146 102 L142 128 L156 130 Z" fill="#0E1013"/>
  </svg>
  <div class="holo">
    <div class="disc"></div><div class="glow"></div><div class="fan"></div><div class="hub"></div>
    <div class="img"></div><div class="case"></div>
  </div>`;
  const TONES = [["#6B4329", "#8A5A3C"], ["#7A4E33", "#9C6A48"], ["#5C3922", "#7D5034"]];
  const ITEMS = [
    { c: "#99C353", h: '<svg class="logo" viewBox="0 0 100 112"><use href="#mark"/></svg>' },
    { c: "#FFD400", h: `<img class="clogo" src="${LG("wonderla.png")}" alt="">` },
    { c: "#E30613", h: `<img class="clogo" src="${LG("value-zone.png")}" alt="">` },
    { c: "#4FA8FF", h: `<img class="clogo" src="${LG("south-india-shopping-mall.png")}" alt="">` },
    { c: "#99C353", h: '<svg class="logo" viewBox="0 0 100 112"><use href="#mark"/></svg>' },
    { c: "#E83E6C", h: `<img class="clogo" src="${LG("kisan-fashion-mall.png")}" alt="">` },
    { c: "#8F5CFF", h: `<img class="clogo" src="${LG("cmr.png")}" alt="">` },
    { c: "#FF7A1A", h: `<img class="clogo" src="${LG("tenali-double-horse.png")}" alt="">` },
    { c: "#C02D9C", h: `<img class="clogo" src="${LG("swathi.png")}" alt="">` },
    { c: "#E0168A", h: `<img class="clogo" src="${LG("subham-grand.png")}" alt="">` },
  ];
  const spots = [{ l: "2%", w: "27%", d: "-.4s", o: .8 }, { l: "71%", w: "27%", d: "-.8s", o: .8 }, { l: "31%", w: "38%", d: "0s", o: 1 }];
  spots.forEach((s, k) => {
    const w = document.createElement("div");
    w.className = "walker"; w.style.cssText = `left:${s.l};width:${s.w};animation-delay:${s.d};z-index:${k}`;
    w.innerHTML = body(k, TONES[k]); stage.appendChild(w);
    if (s.o < 1) w.style.filter = "brightness(.8)";
    $$(".leg,.arm", w).forEach(x => x.style.animationDelay = s.d);
    const img = $(".img", w);
    img.innerHTML = ITEMS.map(it => `<div class="item" style="--c:${it.c}">${it.h}</div>`).join("") + "<i></i><i></i><i></i><i></i><i></i>";
    const items = $$(".item", img); let i = k;
    const show = () => {
      const it = items[i % items.length];
      items.forEach(x => x.classList.remove("on")); it.classList.add("on");
      w.style.setProperty("--c", ITEMS[i % ITEMS.length].c); i++;
    };
    show(); if (!REDUCE) setInterval(show, 2800 + k * 350);
  });
  const T = [{ n: "Tier 1", c: "Hyderabad, Vijayawada", min: 10 }, { n: "Tier 2", c: "Other cities", min: 6 }];
  const st = { t: 0, dev: 15, day: 10 }, m = { v: 300000 };
  function render(anim = true) {
    const t = T[st.t]; st.dev = Math.max(st.dev, t.min); st.day = Math.max(1, st.day);
    $("#bTier").innerHTML = T.map((x, i) => `<button class="opt" aria-pressed="${i === st.t}" data-t="${i}">${x.n}<small>${x.c} · min ${x.min}</small></button>`).join("");
    $("#bMin").textContent = `(minimum ${t.min})`;
    $("#bDev").textContent = st.dev; $("#bDay").textContent = st.day;
    const total = st.dev * st.day * 2000;
    $("#bpSum").textContent = `${st.dev} devices × ${st.day} day${st.day > 1 ? "s" : ""} × ₹2,000`;
    const set = () => $("#bpAmt").textContent = inr(m.v);
    if (anim && !REDUCE) gsap.to(m, { v: total, duration: .5, ease: "power2.out", onUpdate: set }); else { m.v = total; set(); }
  }
  $("#backpacks").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.t) st.t = +b.dataset.t;
    if (b.dataset.s) st[b.dataset.s] += +b.dataset.d;
    render();
  });
  render(false);
}

/* ---------------- Cities (shared) ---------------- */
const CITIES = [
  { name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lng: 83.2185, v: 2, routes: [["Route 1 · Jagadamba", "Jagadamba Jn · Dwaraka Nagar · RTC Complex"], ["Route 2 · RK Beach", "RK Beach · Siripuram · MVP Colony"]] },
  { name: "Tirupati", state: "Andhra Pradesh", lat: 13.6288, lng: 79.4192, v: 1, routes: [["Route 1", '<span class="ph">[Areas to confirm]</span>']] },
  { name: "Kodad", state: "Telangana", lat: 16.9978, lng: 79.9653, v: 1, routes: [["Route 1", "Suryapet district"]] },
  { name: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867, v: 1, routes: [["Route 1", '<span class="ph">[Areas to confirm]</span>']] },
];
const SOON = [["Vijayawada", 16.5062, 80.648], ["Kadapa", 14.4673, 78.8242], ["Warangal", 17.9689, 79.5941], ["Nellore", 14.4426, 79.9865], ["Guntur", 16.3067, 80.4365], ["Rajahmundry", 17.0005, 81.804], ["Kurnool", 15.8281, 78.0373]];
const proj = (lat, lng) => [40 + (lng - 76.8) * 65, 560 - (lat - 12.6) * 72.2];
const selectors = [];
function selectCity(i, from) { selectors.forEach(f => f(i, from)); }

/* ---------------- Estimator ---------------- */
{
  const st = { c: 0, v: 2, all: false, d: 15 }, money = { v: 30000 };
  const optBtn = (lbl, on, data) => `<button class="opt" aria-pressed="${on}" ${data}>${lbl}</button>`;
  function render(animate = true) {
    const c = CITIES[st.c];
    if (st.v > c.v) st.v = c.v;
    $("#eCity").innerHTML = CITIES.map((x, i) => optBtn(`${x.name}<small>${x.v}</small>`, i === st.c, `data-c="${i}"`)).join("");
    let vh = ""; for (let i = 1; i <= c.v; i++) vh += optBtn(i, !st.all && i === st.v, `data-v="${i}"`);
    vh += optBtn(`Select all (${c.v})`, st.all, `data-all="1"`);
    $("#eVeh").innerHTML = vh;
    $("#eDays").innerHTML = [15, 25].map(d => optBtn(`${d} days`, d === st.d, `data-d="${d}"`)).join("");
    const total = st.v * st.d * 1000, sum = `${st.v} vehicle${st.v > 1 ? "s" : ""} × ${st.d} days`;
    $("#eSum").textContent = sum; $("#bSum").textContent = sum;
    $("#eGift").textContent = st.d === 25 ? "+ a complimentary ad video from Sisdial" : "Choose 25 days for a free ad video";
    const set = () => { $("#eAmt").textContent = inr(money.v); $("#bAmt").textContent = inr(money.v); };
    if (animate && !REDUCE) gsap.to(money, { v: total, duration: .7, ease: "power2.out", onUpdate: set }); else { money.v = total; set(); }
    $("#bCity").textContent = c.name; $("#bLive").textContent = `${c.v} vehicle${c.v > 1 ? "s" : ""} live`;
    $("#bDays").textContent = st.d;
    const end = new Date(2026, 11, 25 + st.d - 1);
    $("#bEnd").textContent = end.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    $("#bRoutes").innerHTML = c.routes.map((r, i) => `<div class="route" style="opacity:${i < st.v ? 1 : .4}"><span class="tick">${i < st.v ? "✓" : ""}</span><div><b>${r[0]}</b><span>${r[1]}</span></div></div>`).join("");
  }
  $("#estimate").addEventListener("click", e => {
    const b = e.target.closest(".opt"); if (!b) return;
    if (b.dataset.c) { selectCity(+b.dataset.c, "est"); return; }
    if (b.dataset.v) { st.v = +b.dataset.v; st.all = false; }
    if (b.dataset.all) { st.all = true; st.v = CITIES[st.c].v; }
    if (b.dataset.d) st.d = +b.dataset.d;
    render();
  });
  selectors.push(i => { st.c = i; st.v = Math.min(st.v || 1, CITIES[i].v); if (st.all) st.v = CITIES[i].v; render(); });
  render(false);
}

/* ---------------- Map ---------------- */
{
  const svg = $("#map");
  let g = '<g class="gridl">';
  for (let i = 0; i <= 600; i += 50) g += `<line x1="${i}" y1="0" x2="${i}" y2="600"/><line x1="0" y1="${i}" x2="600" y2="${i}"/>`;
  g += "</g>";
  g += `<text x="120" y="120" fill="rgba(255,255,255,.18)" font-size="14" letter-spacing="6" font-family="Inter">TELANGANA</text>
        <text x="250" y="380" fill="rgba(255,255,255,.18)" font-size="14" letter-spacing="6" font-family="Inter">ANDHRA PRADESH</text>
        <text x="430" y="470" fill="rgba(120,190,255,.25)" font-size="14" letter-spacing="4" font-style="italic" font-family="Fraunces">Bay of Bengal</text>`;
  const hq = proj(13.6288, 79.4192);
  CITIES.forEach(c => { const [x, y] = proj(c.lat, c.lng); g += `<path class="link" d="M${hq[0]} ${hq[1]} Q${(hq[0] + x) / 2 + 40} ${(hq[1] + y) / 2} ${x} ${y}" fill="none" stroke="rgba(153,195,83,.35)" stroke-width="1.5" stroke-dasharray="4 6"/>`; });
  SOON.forEach(([n, la, ln]) => { const [x, y] = proj(la, ln); g += `<g class="soon"><circle cx="${x}" cy="${y}" r="4"/><text x="${x + 9}" y="${y + 4}">${n}</text></g>`; });
  CITIES.forEach((c, i) => {
    const [x, y] = proj(c.lat, c.lng), left = c.name === "Visakhapatnam";
    g += `<g class="pin" data-i="${i}" tabindex="0" role="button" aria-label="${c.name}, ${c.v} vehicle${c.v > 1 ? "s" : ""}">
      <circle class="halo" cx="${x}" cy="${y}" r="14" fill="rgba(153,195,83,.5)"/>
      <circle cx="${x}" cy="${y}" r="10" fill="rgba(153,195,83,.25)"/>
      <circle class="core" cx="${x}" cy="${y}" r="6" fill="#99C353"/>
      <text x="${left ? x - 14 : x + 14}" y="${y - 12}" text-anchor="${left ? "end" : "start"}">${c.name} · ${c.v}</text></g>`;
  });
  svg.innerHTML = g;
  if (!REDUCE) {
    gsap.utils.toArray("#map .link").forEach(l => gsap.to(l, { strokeDashoffset: -100, duration: 6, repeat: -1, ease: "none" }));
    gsap.from("#map .pin", { scale: 0, transformOrigin: "center", stagger: .15, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: "#map", start: "top 75%" } });
  }
  $("#cityList").innerHTML = CITIES.map((c, i) => `<button class="city rv" data-i="${i}"><div><b>${c.name}</b><span>${c.state} · ${c.routes.map(r => r[1]).join(" / ")}</span></div><div class="vc">${c.v}<small>vehicle${c.v > 1 ? "s" : ""}</small></div></button>`).join("");
  const pick = e => { const t = e.target.closest("[data-i]"); if (t) selectCity(+t.dataset.i, "map"); };
  svg.addEventListener("click", pick); $("#cityList").addEventListener("click", pick);
  svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(e); } });
  selectors.push(i => {
    $$("#map .pin").forEach(p => p.classList.toggle("sel", +p.dataset.i === i));
    $$("#cityList .city").forEach(p => p.classList.toggle("sel", +p.dataset.i === i));
  });
  selectCity(0);
}

/* ---------------- Clients ---------------- */
{
  const list = (window.__CLIENTS__ || []).filter(c => c.display !== "hidden").sort((a, b) => a.order - b.order);
  const tile = c => {
    const dealer = c.kind === "dealer";
    if (c.display === "logo" && window.__LOGOS__[c.logo]) {
      return `<div class="logo-tile" title="${c.name}"><div style="display:grid;gap:6px;justify-items:center"><img src="${window.__LOGOS__[c.logo]}" alt="${c.name}" loading="lazy">${dealer ? '<small style="font-size:.62rem;letter-spacing:.16em;color:#9A9DA2;font-weight:600">DEALERS</small>' : ""}</div></div>`;
    }
    return `<div class="logo-tile txt">${c.name}<small>${c.sector}</small></div>`;
  };
  const a = list.filter((_, i) => i % 2 === 0).map(tile).join(""), b = list.filter((_, i) => i % 2 === 1).map(tile).join("");
  $("#mqA").innerHTML = a + a; $("#mqB").innerHTML = b + b;
}

/* ---------------- Proof phone ---------------- */
{
  const t = makeTruck($("#proofScene"));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const tick = () => {
    const d = new Date(), z = n => String(n).padStart(2, "0");
    $("#stTime").textContent = `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} · ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
    $("#stGps").textContent = `${(17.7215 + Math.random() * .0004).toFixed(4)}° N, ${(83.315 + Math.random() * .0004).toFixed(4)}° E`;
  };
  tick(); setInterval(tick, 1000);
}

/* ---------------- Franchise ---------------- */
ScrollTrigger.create({ trigger: ".fr .big", start: "top 80%", once: true, onEnter: () => countUp($(".fr .big [data-count]"), 70, 1.8) });
if (!REDUCE && matchMedia("(hover:hover)").matches) {
  $$(".tilt").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
    });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });
}


/* ---------------- Headline word reveals ---------------- */
function splitWords(el) {
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span"); w.className = "w";
        const i = document.createElement("span"); i.textContent = part; w.appendChild(i); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== "BR") splitWords(n);
  });
}
$$("h2.split").forEach(h => {
  splitWords(h);
  if (REDUCE) return;
  gsap.from($$(".w>span", h), { yPercent: 115, rotate: 4, duration: 1.1, stagger: .06, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
});

/* ---------------- Cursor and magnetic buttons ---------------- */
if (!REDUCE && matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const cur = $(".cursor"), ring = $(".ring", cur), dot = $(".dot", cur);
  const rx = gsap.quickTo(ring, "x", { duration: .45, ease: "power3.out" }), ry = gsap.quickTo(ring, "y", { duration: .45, ease: "power3.out" });
  const dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
  addEventListener("pointermove", e => { cur.classList.add("ready"); rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); }, { passive: true });
  document.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button,.tilt,input,select")));
  $$(".btn").forEach(b => {
    const bx = gsap.quickTo(b, "x", { duration: .5, ease: "elastic.out(1,.4)" }), by = gsap.quickTo(b, "y", { duration: .5, ease: "elastic.out(1,.4)" });
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * .25); by((e.clientY - r.top - r.height / 2) * .35); });
    b.addEventListener("pointerleave", () => { bx(0); by(0); });
  });
}

/* ---------------- Reveals ---------------- */
if (!REDUCE) {
  ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .08, ease: "power3.out" }) });
  gsap.from(".inf .card", { rotation: 12, y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".inf", start: "top 70%" } });
}
addEventListener("load", () => ScrollTrigger.refresh());
})();
