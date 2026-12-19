import type { Metadata } from "next";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";
import { ContactSection } from "@/components/home/Contact";

export const metadata: Metadata = {
  title: "Contact Sisdial",
  description: "Call +91 799 5333 291, WhatsApp or email sales@sisdial.com to book 3D branding vehicle or 3D backpack advertising. Offices in Tirupati, Hyderabad and Kadapa.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getContent();
  const s = content.settings;
  return (
    <>
      <PageHero eyebrow="Contact" crumbs={[{ name: "Contact", path: "/contact" }]}
        title={<>Let&rsquo;s make your brand <em>the talk of the town.</em></>}
        lede={<>Sales: <a href={`tel:${s.phone.tel}`} style={{ color: "#fff", fontWeight: 600 }}>{s.phone.display}</a> · <a href={`mailto:${s.emails.sales}`} style={{ color: "#fff", fontWeight: 600 }}>{s.emails.sales}</a>. Support: <a href={`mailto:${s.emails.support}`} style={{ color: "#fff", fontWeight: 600 }}>{s.emails.support}</a>.</>} />
      <ContactSection content={content} title={false} />
      <Band style={{ paddingTop: 0 }}>
        <h2 className="rv" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)" }}>Our offices</h2>
        <div className="cards3 rv">
          {s.offices.filter(o => !o.soon).map(o => (
            <div className="card-l" key={o.city}>
              <p className="eyebrow">{o.label}</p><h3>{o.city}</h3>
              <address style={{ fontStyle: "normal", color: "var(--muted)" }}>{o.address}, {o.city}, {o.state} {o.pincode}</address>
              <p style={{ marginTop: 8 }}>{o.phones.map(p => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} style={{ display: "block", fontWeight: 600, color: "var(--ink)" }}>{p}</a>)}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}`} rel="noopener" style={{ display: "inline-block", marginTop: 12, textDecoration: "underline" }}>Open in Google Maps</a>
            </div>
          ))}
        </div>
        {s.offices.some(o => o.soon) && (
          <div className="zone-row rv">
            {s.offices.filter(o => o.soon).map(o => <div className="card-l zone" key={o.city}><p className="eyebrow">{o.label}</p><h3>{o.city}</h3><p className="soon-tag">Coming soon</p></div>)}
          </div>
        )}
      </Band>
    </>
  );
}
