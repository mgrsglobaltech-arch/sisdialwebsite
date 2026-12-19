import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "About Sisdial",
  description: "Sisdial Private Limited runs 3D branding vehicles and 3D backpack billboards across Andhra Pradesh and Telangana, from Tirupati, Hyderabad and Kadapa.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { settings: s, services, cities } = await getContent();
  const live = cities.filter(c => c.live);
  return (
    <>
      <PageHero eyebrow="About Sisdial" crumbs={[{ name: "About", path: "/about" }]}
        title={<>Moving billboards for <em>Andhra &amp; Telangana.</em></>}
        lede={<>Sisdial Private Limited puts brands in front of the whole city: 3D branding vehicles with printed banners by day and a 3D display by evening, and 3D backpacks in the crowd. {s.visionStatement ?? <Ph>VISION STATEMENT</Ph>}</>} />
      <Band>
        <div className="cards3 rv">
          <div className="card-l"><p className="eyebrow">Live now</p><h2 style={{ fontSize: "2.4rem" }}>{s.stats.vehicles} vehicles</h2><p>In {live.map(c => c.name).join(", ")}.</p></div>
          <div className="card-l"><p className="eyebrow">Arriving</p><h2 style={{ fontSize: "2.4rem" }}>+{s.stats.arriving}</h2><p>{s.networkNote}</p></div>
          <div className="card-l"><p className="eyebrow">Proof</p><h2 style={{ fontSize: "2.4rem" }}>Every day</h2><p>Video proof of play with date, time and GPS, for every campaign.</p></div>
        </div>
      </Band>
      <Band style={{ paddingTop: 0 }}>
        <p className="eyebrow rv">Sisdial Group</p>
        <Split>More than <em>vehicles.</em></Split>
        <div className="cards3 rv">{services.map(x => <div className="card-l" key={x.name}><h3>{x.name}</h3><p>{x.description}</p></div>)}</div>
      </Band>
      <Band style={{ paddingTop: 0 }}>
        <p className="eyebrow rv">Offices</p>
        <Split>Where to <em>find us.</em></Split>
        <div className="cards3 rv">
          {s.offices.filter(o => !o.soon).map(o => (
            <div className="card-l" key={o.city}><p className="eyebrow">{o.label}</p><h3>{o.city}</h3><p>{o.address}, {o.city}, {o.state} {o.pincode}</p><p style={{ marginTop: 8 }}>{o.phones.map(p => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} style={{ display: "block", fontWeight: 600, color: "var(--ink)" }}>{p}</a>)}</p></div>
          ))}
        </div>
        {s.offices.some(o => o.soon) && (
          <div className="zone-row rv">
            {s.offices.filter(o => o.soon).map(o => <div className="card-l zone" key={o.city}><p className="eyebrow">{o.label}</p><h3>{o.city}</h3><p className="soon-tag">Coming soon</p></div>)}
          </div>
        )}
        <p className="rv" style={{ marginTop: 28 }}><Link href="/contact" className="btn btn-ink">Contact us <span className="arr">→</span></Link></p>
      </Band>
    </>
  );
}
