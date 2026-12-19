import type { Content } from "@/content/types";
import { Split } from "@/components/Split";

/* App previews: phone mockups with realistic screens for each Sisdial app. Static markup + CSS loops, no JavaScript.
   Names, numbers and vehicle IDs on the screens are illustrative. */

const I = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  cal: "M7 2v3M17 2v3M3 8h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  play: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm5 4v8l6-4z",
  wallet: "M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0 13-4v4M16 13.5h2",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  car: "M5 16h14M3 16v-4l2-5h14l2 5v4M7 19a2 2 0 1 0 0-4M17 19a2 2 0 1 0 0-4",
  route: "M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 16h6a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h3",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zm4 4a2 2 0 0 0 4 0",
  pin: "M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  check: "M5 12.5 10 17 19 7",
};
const Ico = ({ d, className }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={"ico " + (className ?? "")} aria-hidden="true"><path d={d} /></svg>
);

function StatusBar() {
  return (
    <div className="sb">
      <b>9:41</b><span className="isl" />
      <span className="sb-r">
        <svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <i className="bat"><i /></i>
      </span>
    </div>
  );
}

function Tabs({ items, on }: { items: [string, string][]; on: number }) {
  return (
    <nav className="tabs">
      {items.map(([d, l], i) => <span key={l} className={i === on ? "on" : undefined}><Ico d={d} />{l}</span>)}
    </nav>
  );
}

/** A mini street map with the routes drawn on it. */
function MiniMap({ live }: { live?: boolean }) {
  return (
    <svg className="mmap" viewBox="0 0 300 170" aria-hidden="true">
      <rect width="300" height="170" fill="#E9EEF2" />
      <path d="M0 120 Q80 100 140 118 T300 96 V170 H0Z" fill="#BFE0F5" />
      <g stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round"><path d="M-10 40 L310 70" /><path d="M60 -10 L95 180" /><path d="M200 -10 L170 180" /><path d="M-10 92 Q150 70 310 84" /></g>
      <g stroke="#fff" strokeWidth="3" fill="none"><path d="M0 15 L300 30" /><path d="M130 0 L140 120" /><path d="M250 0 L255 100" /><path d="M20 0 L30 110" /></g>
      <path d="M40 64 C80 60 100 50 130 58 S190 80 232 60" fill="none" stroke="#99C353" strokeWidth="5" strokeLinecap="round" />
      <path d="M70 100 C110 82 150 96 196 86" fill="none" stroke="#3FC1C9" strokeWidth="5" strokeLinecap="round" opacity={live ? 0.35 : 1} />
      {live ? (
        <g><circle r="14" fill="#2F80ED" opacity=".2" className="me-halo" /><circle r="7" fill="#2F80ED" stroke="#fff" strokeWidth="3" />
          <animateMotion dur="12s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.85;1" calcMode="linear" path="M40 64 C80 60 100 50 130 58 S190 80 232 60" /></g>
      ) : (
        <>
          <g transform="translate(130 58)"><g className="vpin" style={{ ["--d" as string]: "0s" }}><circle r="13" fill="#99C353" opacity=".25" /><circle r="7" fill="#99C353" stroke="#fff" strokeWidth="2.5" /></g></g>
          <g transform="translate(196 86)"><g className="vpin" style={{ ["--d" as string]: ".8s" }}><circle r="13" fill="#3FC1C9" opacity=".25" /><circle r="7" fill="#3FC1C9" stroke="#fff" strokeWidth="2.5" /></g></g>
        </>
      )}
      {live && <circle r="5" fill="#99C353" stroke="#fff" strokeWidth="2" cx="232" cy="60" />}
    </svg>
  );
}

function SisdialScreen() {
  return (
    <div className="scr">
      <StatusBar />
      <div className="ah"><div><small>Book vehicles in</small><b>Visakhapatnam <span className="caret">▾</span></b></div><span className="av"><Ico d={I.bell} /><i /></span></div>
      <div className="seg"><span className="on">LED hologram</span><span>Banner day</span><span>Backpacks</span></div>
      <div className="mapcard"><MiniMap /><span className="chip-live"><i />2 live now</span></div>
      <div className="vlist">
        <div className="vrow sel"><span className="vic" style={{ background: "#EEF6E2", color: "#5E8A22" }}><Ico d={I.car} /></span><div><b>VH-VSP-01</b><small>Jagadamba Jn · Dwaraka Nagar</small></div><span className="cbx"><Ico d={I.check} /></span></div>
        <div className="vrow sel two"><span className="vic" style={{ background: "#E3F6F7", color: "#1F8A90" }}><Ico d={I.car} /></span><div><b>VH-VSP-02</b><small>RK Beach · MVP Colony</small></div><span className="cbx"><Ico d={I.check} /></span></div>
      </div>
      <div className="dates"><Ico d={I.cal} /><div><small>Dates</small><b>1 Jan → 15 Jan · 15 days</b></div><span className="edit">Edit</span></div>
      <div className="sheet"><div><small>2 vehicles · 15 days</small><b>₹30,000</b></div><span className="cta">Continue</span></div>
      <Tabs items={[[I.home, "Home"], [I.cal, "Bookings"], [I.play, "Proof"], [I.wallet, "Wallet"]]} on={0} />
      <div className="toast"><span className="tic" style={{ background: "#99C353" }}><Ico d={I.play} /></span><div><b>Proof video ready</b><small>VH-VSP-02 · 7:42 PM · RK Beach</small></div></div>
    </div>
  );
}

function FranchiseScreen() {
  const bars = [46, 62, 54, 78, 70, 92, 84];
  return (
    <div className="scr">
      <StatusBar />
      <div className="ah"><div><small>Good evening</small><b>Your fleet</b></div><span className="av ini">RK</span></div>
      <div className="earn">
        <small>Earnings · December</small>
        <b>₹1,28,400</b>
        <span className="up">▲ 12% vs Nov</span>
        <div className="bars">{bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />)}</div>
        <div className="days">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}</div>
      </div>
      <div className="fl">
        <div className="frow"><span className="dot on" /><div><b>VH-HYD-01</b><small>On route · Ameerpet loop</small></div><em>6h 20m</em></div>
        <div className="frow"><span className="dot on" /><div><b>VH-KDD-01</b><small>On route · Kodad town</small></div><em>5h 05m</em></div>
        <div className="frow"><span className="dot" /><div><b>VH-TPT-01</b><small>Starts 6:00 PM</small></div><em>Booked</em></div>
      </div>
      <div className="occ"><div><small>Screen slots sold · this week</small><b>8 of 10</b></div><span className="slots">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 8 ? "on" : undefined} />)}</span></div>
      <div className="payout"><div><small>Next payout · Fri</small><b>₹31,250</b></div><span className="cta">Details</span></div>
      <Tabs items={[[I.chart, "Earnings"], [I.car, "Vehicles"], [I.cal, "Bookings"], [I.user, "Profile"]]} on={0} />
      <div className="toast"><span className="tic" style={{ background: "#3FC1C9" }}><Ico d={I.cal} /></span><div><b>New booking · 25 days</b><small>VH-TPT-01 · Multi-Ads · from 1 Jan</small></div></div>
    </div>
  );
}

function DriverScreen() {
  return (
    <div className="scr">
      <StatusBar />
      <div className="ah"><div><small>VH-VSP-02</small><b>On duty</b></div><span className="sw on"><i /></span></div>
      <div className="mapcard tall"><MiniMap live /><span className="chip-live"><i />Sharing location</span></div>
      <div className="next"><Ico d={I.pin} /><div><small>Next stop · 1.2 km</small><b>Dwaraka Nagar</b></div><em>6 min</em></div>
      <div className="recw"><span className="rec-btn"><i /></span><div><b>Record proof</b><small>30 s video · auto-stamped</small></div></div>
      <div className="now"><span className="thumb"><i /></span><div><small>Now on screen · Ad 04 of 10</small><b>Shopping mall · 30 s</b><span className="np"><i /></span></div></div>
      <div className="prog"><div><small>Today&rsquo;s proofs</small><b>3 of 4</b></div><span className="bar"><i /></span></div>
      <Tabs items={[[I.route, "Route"], [I.play, "Proofs"], [I.cal, "Shifts"], [I.user, "Me"]]} on={0} />
      <div className="toast"><span className="tic" style={{ background: "#FF3B30" }}><Ico d={I.check} /></span><div><b>Proof uploaded</b><small>GPS 17.7215° N · 83.3150° E</small></div></div>
    </div>
  );
}

const SCREENS: Record<string, React.ReactNode> = { sisdial: <SisdialScreen />, franchise: <FranchiseScreen />, driver: <DriverScreen /> };

export function Apps({ content, headingLevel = 2 }: { content: Content; headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="apps" id="apps">
      <div className="wrap">
        <p className="eyebrow rv">Coming soon · Android &amp; iOS</p>
        <Split as={H}>Three apps, <em>one network.</em></Split>
        <div className="grid">
          {content.settings.apps.map((a, i) => (
            <article className="app rv" key={a.key} style={{ ["--i" as string]: i }}>
              <h3>{a.name}</h3><p>{a.audience}</p>
              {a.android || a.ios ? (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
                  {a.android && <a className="soon" href={a.android} rel="noopener">Google Play</a>}
                  {a.ios && <a className="soon" href={a.ios} rel="noopener">App Store</a>}
                </div>
              ) : <span className="soon">Coming soon</span>}
              <div className="device" aria-hidden="true"><div className="dev-frame"><span className="btn-side" />{SCREENS[a.key]}<span className="glare" /></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
