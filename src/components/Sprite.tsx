/** The Sisdial mark as an SVG symbol, so every icon, truck door and hologram can `<use href="#sisdial-mark">`. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="sisdial-mark" viewBox="0 0 100 112">
          <mask id="mk-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="112">
            <rect width="100" height="112" fill="#fff" />
            <path d="M95 2 L5 92" stroke="#000" strokeWidth="5" />
            <rect x="27" y="29" width="42" height="11" rx="5.5" fill="#000" />
            <rect x="-4" y="52" width="30" height="11" rx="5.5" fill="#000" />
            <path d="M75 40 V70 H45 Z" fill="#000" />
          </mask>
          <g mask="url(#mk-cut)">
            <path d="M20 4 H90 L8 86 V16 Q8 4 20 4 Z" fill="#99C353" />
            <path d="M92 6 V78 Q92 90 80 90 H72 L54 110 L60 90 H10 Z" fill="#7A7A7A" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Brand() {
  return (
    <>
      <svg aria-hidden="true"><use href="#sisdial-mark" /></svg>
      <span className="wm"><b>SIS</b><span>DIAL</span>{" "}<small>Group</small></span>
    </>
  );
}

/** Yellow marker for content the client has not supplied yet. */
export function Ph({ children }: { children: React.ReactNode }) {
  return <span className="ph">[{children}]</span>;
}
