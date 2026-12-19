/* A night market street in CSS 3D for the backpack section. The camera walks with the promoters,
   so shopfronts, lamps and festival lights stream past while the promoters walk away down the street.
   Units are cqw of .bp-stage (container-type: inline-size). Generic shops only: no real brands or text. */
import { rng } from "./util";

const SIGN = ["#FF6B5E", "#FFC24B", "#3FC1C9", "#99C353", "#FF6FA3", "#7FA8FF", "#F2A33A"];
const SHOP = ["#FFCF8A", "#FFE3B0", "#BFF0FF", "#FFD6E8", "#E7FFC4"];

/** One repeat of shop facades, 2500 × 1000 units, ground at the bottom. */
function facade(seed: number) {
  const r = rng(seed);
  let x = 0, h = "";
  while (x < 2500) {
    const w = Math.min(2500 - x, 380 + r() * 220), top = 60 + r() * 260, body = ["#151A23", "#1A202B", "#121722", "#1D1A24"][Math.floor(r() * 4)];
    h += `<rect x="${x}" y="${top}" width="${w}" height="${1000 - top}" fill="${body}"/>`;
    h += `<rect x="${x}" y="${top}" width="${w}" height="10" fill="#2A3140"/>`;
    // Upper floors: windows, some lit; a balcony rail per floor.
    for (let wy = top + 50; wy < 640; wy += 110) {
      for (let wx = x + 30; wx < x + w - 70; wx += 85) {
        const lit = r() > 0.5;
        h += `<rect x="${wx}" y="${wy}" width="46" height="60" rx="3" fill="${lit ? (r() > 0.8 ? "#BFE7FF" : "#FFD28A") : "#0B0E14"}" opacity="${lit ? 0.85 : 1}"/>`;
      }
      h += `<rect x="${x + 16}" y="${wy + 72}" width="${w - 32}" height="5" fill="#2E3644"/>`;
    }
    // Sign board with glowing bars (no lettering), then the lit shop front.
    const sc = SIGN[Math.floor(r() * SIGN.length)], shop = SHOP[Math.floor(r() * SHOP.length)];
    h += `<rect x="${x + 24}" y="672" width="${w - 48}" height="84" rx="8" fill="${sc}"/>`;
    h += `<rect x="${x + 24}" y="672" width="${w - 48}" height="84" rx="8" fill="url(#gl)"/>`;
    h += `<rect x="${x + 60}" y="702" width="${(w - 120) * (0.45 + r() * 0.4)}" height="22" rx="11" fill="#fff" opacity=".85"/>`;
    h += `<rect x="${x + 30}" y="770" width="${w - 60}" height="230" fill="${shop}" opacity=".92"/>`;
    h += `<rect x="${x + 30}" y="770" width="${w - 60}" height="${40 + r() * 60}" fill="#2B2F38"/>`;
    for (let gx = x + 50; gx < x + w - 70; gx += 46) h += `<rect x="${gx}" y="${880 + r() * 40}" width="30" height="120" rx="4" fill="${SIGN[Math.floor(r() * SIGN.length)]}" opacity=".55"/>`;
    h += `<rect x="${x}" y="${top}" width="8" height="${1000 - top}" fill="#0A0D12"/>`;
    x += w;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2500 1000" preserveAspectRatio="none"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${h}</svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
}


/** Charminar, Hyderabad (16th-century monument), lit at night: it closes the street, so the scene reads as a real city. */
const CHARMINAR = (() => {
  const stone = "#EBC995", shade = "#C9A26E", hole = "#4A2E1E";
  const minaret = (x: number) => `<rect x="${x}" y="30" width="18" height="182" fill="${stone}"/><rect x="${x + 12}" y="30" width="6" height="182" fill="${shade}"/>
    ${[62, 108, 152].map(y => `<rect x="${x - 4}" y="${y}" width="26" height="6" fill="${stone}"/><rect x="${x - 4}" y="${y + 6}" width="26" height="3" fill="${shade}"/>`).join("")}
    <path d="M${x - 1} 30 Q${x + 9} 6 ${x + 19} 30 Z" fill="${stone}"/><rect x="${x + 8}" y="0" width="2" height="10" fill="${stone}"/>`;
  const arch = (cx: number, w: number, top: number, bottom: number, fill = hole) =>
    `<path d="M${cx - w / 2} ${bottom} V${top + w * 0.55} Q${cx - w / 2} ${top + w * 0.1} ${cx} ${top} Q${cx + w / 2} ${top + w * 0.1} ${cx + w / 2} ${top + w * 0.55} V${bottom} Z" fill="${fill}"/>`;
  let gallery = "";
  for (let i = 0; i < 11; i++) gallery += arch(44 + i * 11.2, 7, 70, 84, "#5C3A24");
  return `<svg viewBox="-10 -4 220 220" aria-hidden="true"><defs><radialGradient id="cmg"><stop offset="0" stop-color="#FFC77A" stop-opacity=".55"/><stop offset="1" stop-color="#FFC77A" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="100" cy="150" rx="120" ry="90" fill="url(#cmg)"/>
    <rect x="22" y="64" width="156" height="148" fill="${stone}"/><rect x="22" y="64" width="156" height="5" fill="#FFF0D2"/>
    <rect x="22" y="88" width="156" height="4" fill="${shade}"/>${gallery}
    ${arch(100, 74, 104, 212)}${arch(100, 74, 104, 212, "url(#cmg)")}${arch(40, 22, 150, 212)}${arch(160, 22, 150, 212)}
    ${minaret(8)}${minaret(174)}</svg>`;
})();

const lamp = (n: string) => `<svg viewBox="0 0 40 300" aria-hidden="true"><defs><radialGradient id="lamp-${n}"><stop offset="0" stop-color="#FFE3A3"/><stop offset=".35" stop-color="#FFC56B" stop-opacity=".6"/><stop offset="1" stop-color="#FFC56B" stop-opacity="0"/></radialGradient></defs>
  <circle cx="20" cy="22" r="20" fill="url(#lamp-${n})"/><rect x="18" y="24" width="4" height="276" fill="#2B313B"/><rect x="11" y="16" width="18" height="10" rx="4" fill="#FFF3D6"/></svg>`;

function lights(seed: number) {
  const r = rng(seed), cols = ["#FFD36E", "#FF6B5E", "#99C353", "#3FC1C9", "#FF6FA3"];
  let b = "";
  for (let i = 1; i < 30; i++) {
    const t = i / 30, x = t * 1000, y = 30 + Math.sin(t * Math.PI) * 70;
    b += `<circle cx="${x}" cy="${y}" r="7" fill="${cols[Math.floor(r() * cols.length)]}"/>`;
  }
  return `<svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 Q500 170 1000 30" fill="none" stroke="#3A3F48" stroke-width="3"/>${b}</svg>`;
}

/** The street: sky, floor, two shop walls, lamps and light strings. Walkers are added into `.world`. */
export function streetHTML() {
  let lamps = "", strings = "";
  for (let i = 0; i < 4; i++) {
    lamps += `<div class="st-lamp l" style="animation-delay:${(-i * 18.5) / 4}s">${lamp(`l${i}`)}</div><div class="st-lamp r" style="animation-delay:${(-i * 18.5) / 4 - 2.3}s">${lamp(`r${i}`)}</div>`;
  }
  for (let i = 0; i < 3; i++) strings += `<div class="st-lights" style="animation-delay:${(-i * 18.5) / 3 - 1}s">${lights(40 + i)}</div>`;
  return `<div class="st-sky"><i></i><div class="st-landmark">${CHARMINAR}</div><div class="st-haze"></div></div>
  <div class="st-view"><div class="world">
    <div class="st-floor"><div class="tex"></div></div>
    <div class="st-wall l"><div class="tex" style="background-image:${facade(3)}"></div></div>
    <div class="st-wall r"><div class="tex" style="background-image:${facade(9)}"></div></div>
    ${lamps}${strings}
  </div></div>`;
}

/** Where each promoter walks: position (cqw), depth (cqw, negative is away) and a drift pattern. */
export const LANES = [
  { left: 30, z: -35, drift: "a", delay: 0 },
  { left: -44, z: -220, drift: "b", delay: -3 },
  { left: 118, z: -320, drift: "c", delay: -6 },
  { left: 7, z: -560, drift: "b", delay: -1.5 },
];
