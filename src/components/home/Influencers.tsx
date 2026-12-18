import Link from "next/link";
import type { Content } from "@/content/types";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

export function Influencers({ content }: { content: Content }) {
  const pct = content.settings.influencerCommissionPct;
  return (
    <section className="inf" id="influencers">
      <div className="wrap grid">
        <div>
          <p className="eyebrow rv" style={{ color: "var(--ink)" }}>Influencers &amp; freelancers</p>
          <Split>Bring a brand. <em>Earn on every booking.</em></Split>
          <p className="lede rv" style={{ marginTop: 16 }}>Creators with 50K+ followers can offer clients a combo: one day on your page plus one day on a Sisdial vehicle, from ₹1,000. Share your referral code or link and track earnings in the Sisdial app.</p>
          <Link href="/partners" className="btn btn-ink rv" style={{ marginTop: 26 }}>Become a partner <span className="arr">→</span></Link>
        </div>
        <div className="card rv">
          <small style={{ color: "var(--muted-d)", letterSpacing: ".14em", fontSize: ".72rem", fontWeight: 600 }}>COMBO FROM</small>
          <div className="amt">₹1,000</div>
          <ul style={{ marginTop: 16 }}>
            <li><span>Includes</span><b>Instagram post + vehicle ad</b></li>
            <li><span>Duration</span><b>1 day</b></li>
            <li><span>Your commission</span><b>{pct == null ? <Ph>X%</Ph> : `${pct}%`} per booking</b></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
