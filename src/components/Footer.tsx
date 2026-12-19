import Link from "next/link";
import { cacheLife } from "next/cache";
import type { Content } from "@/content/types";
import { Split } from "@/components/Split";
import { AP, TS, project } from "@/lib/geo/india";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Office map frame: Andhra Pradesh & Telangana, with a little margin. */
const FOOT_VIEW = (() => {
  const [x1, y1] = project(20.1, 76.4), [x2, y2] = project(12.4, 85);
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
})();

export function Footer({ content }: { content: Content }) {
  const { settings: s, cities, clients } = content;
  const offices = s.offices.map(o => ({ ...o, p: project(o.lat, o.lng) }));
  const open = offices.filter(o => !o.soon), soon = offices.filter(o => o.soon);
  const u = FOOT_VIEW.w / 420;
  // Route arcs link the open offices only.
  const arcs = open.map((o, i) => {
    const n = open[(i + 1) % open.length], [x1, y1] = o.p, [x2, y2] = n.p;
    return `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * 0.35} ${(y1 + y2) / 2 - (x2 - x1) * 0.35} ${x2} ${y2}`;
  });
  const logos = clients.filter(c => c.kind === "brand");
  const row = (list: typeof logos) => list.map(c => <li key={c.name}><img src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" /></li>);
  return (
    <footer className="foot" id="footer">
      <div className="foot-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <div className="cta">
          <div>
            <p className="eyebrow rv">Ready when you are</p>
            <Split>Let&rsquo;s make your brand <em>the talk of the town.</em></Split>
          </div>
          <div className="cta-actions rv">
            <Link className="btn btn-green" href="/contact">Book an ad <span aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href={`tel:${s.phone.tel}`}>Call {s.phone.display}</a>
            <a className="btn btn-ghost" href={`https://wa.me/${s.whatsapp.number}`} rel="noopener">WhatsApp us</a>
            <a className="cta-mail" href={`mailto:${s.emails.sales}`}>{s.emails.sales}</a>
          </div>
        </div>
      </div>
      <div className="logo-river">
        <p className="sr-only">Brands that advertise with Sisdial</p>
        <ul className="lr-row">{row(logos)}{row(logos).map(e => <li key={"d" + e.key} aria-hidden="true">{e.props.children}</li>)}</ul>
      </div>
      <div className="wrap">
        <div className="foot-net">
          <svg className="foot-map rv" viewBox={`${FOOT_VIEW.x} ${FOOT_VIEW.y} ${FOOT_VIEW.w} ${FOOT_VIEW.h}`} role="img" aria-label={`Sisdial offices in ${open.map(o => o.city).join(", ")}; zone offices coming soon in ${soon.map(o => o.city).join(" and ")}`}>
            <path d={TS} className="fm-st" vectorEffect="non-scaling-stroke" />
            <path d={AP} className="fm-st" vectorEffect="non-scaling-stroke" />
            {cities.filter(c => c.live).map(c => { const [x, y] = project(c.lat, c.lng); return <circle key={c.slug} cx={x} cy={y} r={u * 3.2} className="fm-city" />; })}
            {arcs.map((d, i) => (
              <g key={i}>
                <path id={`farc${i}`} d={d} className="fm-arc" vectorEffect="non-scaling-stroke" />
                <circle r={u * 4} className="fm-car"><animateMotion dur={`${5 + i}s`} repeatCount="indefinite" begin={`${-i * 1.7}s`}><mpath href={`#farc${i}`} /></animateMotion></circle>
              </g>
            ))}
            {offices.map((o, i) => (
              <g key={o.city} className={"opin" + (o.soon ? " soon" : "")} data-i={i} transform={`translate(${o.p[0]} ${o.p[1]}) scale(${u})`}>
                {o.soon ? <circle r="9" className="ring-soon" /> : <><circle r="16" className="ring" /><circle r="7" className="dot" /></>}
                <text x={o.p[0] > FOOT_VIEW.x + FOOT_VIEW.w * 0.55 ? -14 : 14} y="-12" textAnchor={o.p[0] > FOOT_VIEW.x + FOOT_VIEW.w * 0.55 ? "end" : "start"}>{o.city}</text>
              </g>
            ))}
          </svg>
          <div className="offices">
            {open.map((o, i) => (
              <div key={o.city} className="office rv" data-i={i}>
                <span className="oi" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg></span>
                <div>
                  <small>{o.label}</small><b>{o.city}</b>
                  <p>{o.address}, {o.city}, {o.state} {o.pincode}</p>
                  <p className="tel">{o.phones.map((ph, j) => <a key={ph} href={`tel:${ph.replace(/\s/g, "")}`}>{j > 0 && " · "}{ph}</a>)}</p>
                  <a className="dir" href={`https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}`} rel="noopener" target="_blank">Get directions →</a>
                </div>
              </div>
            ))}
            {soon.length > 0 && (
              <div className="office-soon rv">
                {soon.map(o => <div key={o.city} className="office small"><div><small>{o.label}</small><b>{o.city}</b><span className="soon-tag">Coming soon</span></div></div>)}
              </div>
            )}
          </div>
        </div>
        <div className="areas">
          <div className="rv">
            <small>Vehicle advertising in</small>
            <nav aria-label="Vehicle advertising cities">{cities.map(c => <Link key={c.slug} href="/#locations" className={"chip" + (c.live ? " live" : "")}><i aria-hidden="true" />{c.name}{c.live && <span className="sr-only"> (live)</span>}</Link>)}</nav>
          </div>
          <div className="rv">
            <small>3D backpack advertising in</small>
            <nav aria-label="Backpack advertising cities">{["Hyderabad", "Visakhapatnam", "Vijayawada", "Tirupati", "Nellore", "Ongole", "Kakinada", "Any city on request"].map(c => <Link key={c} href="/#backpacks" className="chip holo-chip"><i aria-hidden="true" />{c}</Link>)}</nav>
          </div>
          <div className="rv">
            <small>Sisdial</small>
            <nav aria-label="Pages" className="pages">
              <Link href="/about">About</Link><Link href="/packages">Packages</Link><Link href="/franchise">Franchise</Link>
              <Link href="/partners">Influencers &amp; partners</Link><Link href="/clients">Clients</Link><Link href="/apps">Apps</Link><Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
        <div className="base">
          <span><Brandmark /> © <Year /> Sisdial Private Limited · Moving billboards across Andhra Pradesh &amp; Telangana</span>
          <nav aria-label="Social and legal">
            <a href={s.social.facebook} rel="noopener">Facebook</a><a href={s.social.instagram} rel="noopener">Instagram</a><a href={s.social.youtube} rel="noopener">YouTube</a>
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refund-policy">Refund policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function Brandmark() {
  return <svg className="base-mark" viewBox="0 0 100 112" aria-hidden="true"><use href="#sisdial-mark" /></svg>;
}

export function WhatsApp({ number }: { number: string }) {
  return (
    <a className="wa" href={`https://wa.me/${number}`} aria-label="Chat with Sisdial on WhatsApp" rel="noopener">
      <svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c0-.2-.3-.3-.6-.4z" /></svg>
    </a>
  );
}
