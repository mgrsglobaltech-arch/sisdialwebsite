/* Back view of a promoter wearing the hologram backpack. Ported from the approved demo. */
export const walkerHTML = (n: number, tone: [string, string]) => `<svg viewBox="0 0 260 560" aria-hidden="true">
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

export const TONES: [string, string][] = [["#6B4329", "#8A5A3C"], ["#7A4E33", "#9C6A48"], ["#5C3922", "#7D5034"]];
