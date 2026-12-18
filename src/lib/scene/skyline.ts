import { rng } from "./util";

export function skyline(seed: number) {
  const r = rng(seed);
  let x = 0, back = "", front = "", wins = "";
  while (x < 1600) { const w = 50 + r() * 90, h = 120 + r() * 230; back += `<rect class="bb" x="${x}" y="${400 - h}" width="${w}" height="${h}"/>`; x += w + 4; }
  x = -20;
  while (x < 1600) {
    const w = 40 + r() * 80, h = 70 + r() * 180, y = 400 - h;
    front += `<rect class="bf" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if (r() > 0.7) front += `<rect class="bf" x="${x + w / 2 - 2}" y="${y - 26}" width="4" height="26"/>`;
    for (let wy = y + 12; wy < 392; wy += 16)
      for (let wx = x + 8; wx < x + w - 10; wx += 13)
        if (r() > 0.62) wins += `<rect class="win${r() > 0.86 ? " g" : ""}" x="${wx}" y="${wy}" width="6" height="8"/>`;
    x += w + 2;
  }
  return `<svg class="skysvg" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="gb">${back}</g><g class="gf">${front}${wins}</g></svg>`;
}

export function bokeh(seed: number) {
  const r = rng(seed);
  const cols = ["#FFC979", "#FFB45E", "#FF6B5E", "#99C353", "#FFFFFF", "#7FD3FF"];
  let h = "";
  for (let i = 0; i < 22; i++) {
    const sz = 6 + r() * 26, c = cols[Math.floor(r() * cols.length)];
    h += `<i style="left:${r() * 100}%;top:${42 + r() * 34}%;width:${sz}px;height:${sz}px;background:radial-gradient(circle,${c} 0,${c}aa 40%,transparent 70%);opacity:${0.25 + r() * 0.45};filter:blur(${1 + r() * 3}px);--d:${3 + r() * 5}s;--dl:-${r() * 5}s"></i>`;
  }
  return h;
}

export function lamps(width: number) {
  const lamp = (x: number) => `<svg viewBox="0 0 140 320" style="left:${x}px"><defs>
    <radialGradient id="lg${x}"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".95"/><stop offset=".35" stop-color="#FFB45E" stop-opacity=".35"/><stop offset="1" stop-color="#FFB45E" stop-opacity="0"/></radialGradient>
    <linearGradient id="lc${x}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient></defs>
    <path d="M34 34 L-30 330 L110 330 Z" fill="url(#lc${x})"/>
    <rect x="104" y="30" width="5" height="290" fill="#1C2129"/><rect x="104" y="30" width="1.5" height="290" fill="#5B6573" opacity=".6"/>
    <path d="M106 34 Q106 18 88 18 H46" fill="none" stroke="#1C2129" stroke-width="5"/>
    <rect x="22" y="14" width="30" height="10" rx="5" fill="#2A303A"/><rect x="26" y="22" width="22" height="4" rx="2" fill="#FFF1D6"/>
    <circle cx="37" cy="26" r="46" fill="url(#lg${x})"/>
    <ellipse cx="40" cy="332" rx="90" ry="10" fill="#FFB45E" opacity=".12"/></svg>`;
  let t = "";
  for (let x = 0; x < width + 1000; x += 460) t += lamp(x);
  return t;
}

export function trails(seed: number) {
  const r = rng(seed);
  let h = "";
  for (let i = 0; i < 9; i++) {
    const red = r() > 0.5;
    h += `<span class="trail" style="top:${8 + r() * 84}%;width:${80 + r() * 200}px;background:linear-gradient(90deg,transparent,${red ? "#FF4D4D" : "#FFF1C9"});animation-duration:${1.4 + r() * 2.2}s;animation-delay:-${r() * 3}s"></span>`;
  }
  return h;
}
