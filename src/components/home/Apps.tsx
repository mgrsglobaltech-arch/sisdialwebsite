import type { Content } from "@/content/types";
import { Split } from "@/components/Split";

const MINI: Record<string, React.ReactNode> = {
  sisdial: <div className="mini"><div className="row" style={{ width: "60%" }} /><div className="mmap" /><div className="mbtn">Book 2 vehicles · ₹30,000</div></div>,
  franchise: <div className="mini"><div className="earn"><small>This week</small>₹42,800</div><div className="bars">{[40, 65, 50, 85, 70, 95, 60].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div><div className="mbtn">Weekly payout</div></div>,
  driver: <div className="mini"><div className="toggle">On duty <i /></div><div className="recbtn"><i /></div><div className="row" /></div>,
};

export function Apps({ content, headingLevel = 2 }: { content: Content; headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="apps" id="apps">
      <div className="wrap">
        <p className="eyebrow rv">Coming soon · Android &amp; iOS</p>
        <Split as={H}>Three apps, <em>one network.</em></Split>
        <div className="grid">
          {content.settings.apps.map(a => (
            <article className="app rv" key={a.key}>
              <h3>{a.name}</h3><p>{a.audience}</p>
              {a.android || a.ios ? (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
                  {a.android && <a className="soon" href={a.android} rel="noopener">Google Play</a>}
                  {a.ios && <a className="soon" href={a.ios} rel="noopener">App Store</a>}
                </div>
              ) : <span className="soon">Coming soon</span>}
              <div aria-hidden="true">{MINI[a.key]}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
