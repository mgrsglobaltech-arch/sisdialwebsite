import Link from "next/link";
import type { Content, FranchiseModel } from "@/content/types";
import { inr } from "@/lib/format";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

export function ModelCard({ m }: { m: FranchiseModel }) {
  return (
    <article className={"model rv tilt" + (m.highlight ? " dark" : "")}>
      <div className="code">{m.code}</div><div className="full">{m.fullName}</div>
      <ul>{m.rows.map(r => <li key={r.label}><span>{r.label}</span><b>{r.value ?? <Ph>TO CONFIRM</Ph>}</b></li>)}</ul>
    </article>
  );
}

export function Franchise({ content }: { content: Content }) {
  const vision = content.settings.visionStatement;
  return (
    <section className="light fr" id="franchise">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="eyebrow rv">Franchise</p>
            <Split>Run a Sisdial vehicle <em>in your city.</em></Split>
            <p className="lede rv" style={{ marginTop: 16 }}>Own the vehicle, we bring the advertisers. Live GPS tracking, a driver app with proof videos, and weekly payouts. {vision ?? <Ph>VISION STATEMENT</Ph>}</p>
          </div>
          <div className="big rv"><span data-count="70" data-dur="1.8">70</span>%<small>of the business Sisdial brings is yours, on the FOFO model.</small></div>
        </div>
        <div className="models">{content.franchiseModels.map(m => <ModelCard key={m.code} m={m} />)}</div>
        <div className="cta rv"><p className="lede">Also earn from backpack billboards at {inr(content.backpack.pricePerDevicePerDay)} per device per day.</p><Link href="/franchise" className="btn btn-ink">Explore franchise models <span className="arr">→</span></Link></div>
      </div>
    </section>
  );
}
