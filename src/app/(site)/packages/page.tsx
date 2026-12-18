import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";
import { Packages } from "@/components/home/Packages";
import { Estimator } from "@/components/home/Estimator";
import { BackpackCalculator, BackpackStage } from "@/components/home/Backpacks";
import { inr } from "@/lib/format";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "Vehicle Advertising Packages & Prices",
  description: "LED vehicle ad packages: Multi-Ads from ₹1,000 per vehicle per day, Dedicated from ₹10,000, Static Banner and Classifieds. Hologram backpacks at ₹2,000 per device per day.",
  alternates: { canonical: "/packages" },
};

export default async function PackagesPage() {
  const content = await getContent();
  const { packages, backpack, settings } = content;
  return (
    <>
      <PageHero eyebrow="Packages & prices" crumbs={[{ name: "Packages", path: "/packages" }]}
        title={<>Simple prices, <em>by the day.</em></>}
        lede={`Book a printed banner for the day, a share of the evening LED screen, the whole screen, or a classified. ${settings.gstNote}`} />
      <Packages content={content} />
      <Band>
        <p className="eyebrow rv">All packages at a glance</p>
        <Split>Compare <em>side by side.</em></Split>
        <div className="rv" style={{ overflowX: "auto", marginTop: 34 }}>
          <table className="cmp">
            <thead><tr><th scope="col">Package</th><th scope="col">When</th><th scope="col">Duration</th><th scope="col">Price</th><th scope="col">Extras</th></tr></thead>
            <tbody>
              {packages.map(p => (
                <tr key={p.key}>
                  <th scope="row">{p.name}</th><td>{p.slot}</td><td>{p.durations.join(", ")}</td>
                  <td>{p.pricing.amount == null ? <Ph>PRICE</Ph> : p.pricing.kind === "perDay" ? `From ${inr(p.pricing.amount)} per vehicle per day` : `${inr(p.pricing.amount)} ${p.pricing.label}`}</td>
                  <td>{p.extras ?? "-"}</td>
                </tr>
              ))}
              <tr><th scope="row">Backpack billboards</th><td>Day or evening, on foot</td><td>Any number of days</td><td>{inr(backpack.pricePerDevicePerDay)} per device per day</td><td>{backpack.tiers.map(t => `${t.name} minimum ${t.minimum}`).join(" · ")}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="fine rv" style={{ marginTop: 14, color: "var(--muted)" }}>All prices exclude 18% GST. City prices may vary; local offers are shown in the Sisdial app.</p>
      </Band>
      <Estimator content={content} />
      <section className="bp" id="backpacks">
        <div className="wrap">
          <div className="bp-head">
            <div><p className="eyebrow rv">Backpack billboards</p><Split>Price your <em>walking ads.</em></Split></div>
            <p className="lede rv">{inr(backpack.pricePerDevicePerDay)} per device per day. Minimum {backpack.tiers.map(t => `${t.minimum} devices in ${t.name} (${t.cities})`).join(" and ")}.</p>
          </div>
          <div className="bp-grid"><BackpackStage content={content} /><BackpackCalculator content={content} /></div>
        </div>
      </section>
      <Band>
        <p className="eyebrow rv">Booking policies</p>
        <Split>Fair, <em>and written down.</em></Split>
        <div className="cards3 rv">
          <div className="card-l"><h3>Wallet, not refunds</h3><p>Cancelled bookings go to your Sisdial wallet, valid for 3 months on any ad, in any city.</p></div>
          <div className="card-l"><h3>Breakdown days don&rsquo;t count</h3><p>If a vehicle can&rsquo;t run, that day is not counted. Pick a replacement day or take a wallet credit.</p></div>
          <div className="card-l"><h3>Daily proof</h3><p>A video of your ad on the road, stamped with date, time, GPS location and vehicle ID, every day.</p></div>
        </div>
        <p className="rv" style={{ marginTop: 28 }}><Link href="/refund-policy" className="btn btn-ink">Read the refund policy <span className="arr">→</span></Link> <Link href="/contact" className="btn btn-ghost-dark" style={{ marginLeft: 8 }}>Ask for a quote</Link></p>
      </Band>
    </>
  );
}
