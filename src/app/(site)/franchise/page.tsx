import type { Metadata } from "next";
import { Suspense } from "react";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";
import { ModelCard } from "@/components/home/Franchise";
import { ContactForm } from "@/components/ContactForm";
import { Ph } from "@/components/Sprite";
import { inr } from "@/lib/format";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "Ad Vehicle Franchise: FOFO, FOCO & FICO",
  description: "Run a Sisdial LED hologram ad vehicle in your city. Three franchise models: FOFO, FOCO and FICO. Earn 70% of the business Sisdial brings on FOFO, with weekly payouts.",
  alternates: { canonical: "/franchise" },
};

const GET = [
  ["Advertisers, brought to you", "Sisdial sells the screen time and the banner space across the network, so your vehicle earns from day one."],
  ["Driver app with proof videos", "Your driver goes on duty, loads approved ads and records the daily proof videos clients pay for."],
  ["Live GPS tracking", "See where your vehicle is and what it is playing, from the Sisdial Franchise app."],
  ["Clear payouts", "Bookings, earnings and payouts in one place. Weekly on FOFO, monthly on FOCO."],
  ["Backpack billboards too", "Add hologram backpacks and earn at ₹2,000 per device per day."],
  ["Training and branding", "Vehicle branding, ad formats and on-ground support from the Sisdial team."],
];

export default async function FranchisePage() {
  const content = await getContent();
  const { franchiseModels: models, franchisePartners: partners, gallery, settings } = content;
  const labels = [...new Set(models.flatMap(m => m.rows.map(r => r.label)))];
  return (
    <>
      <PageHero eyebrow="Franchise" crumbs={[{ name: "Franchise", path: "/franchise" }]}
        title={<>Run a Sisdial vehicle <em>in your city.</em></>}
        lede={<>Own the vehicle, we bring the advertisers. {settings.visionStatement ?? <Ph>VISION STATEMENT</Ph>}</>}>
        <div className="ctas" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
          <a href="#apply" className="btn btn-green">Apply for a franchise <span className="arr">→</span></a>
          <a href="#models" className="btn btn-ghost">Compare the models</a>
        </div>
      </PageHero>
      <Band id="models">
        <p className="eyebrow rv">Three models</p>
        <Split>Pick how involved <em>you want to be.</em></Split>
        <div className="fr" style={{ padding: 0, background: "none" }}><div className="models">{models.map(m => <ModelCard key={m.code} m={m} />)}</div></div>
        <div className="rv" style={{ overflowX: "auto", marginTop: 40 }}>
          <table className="cmp">
            <caption className="sr-only">Franchise models compared</caption>
            <thead><tr><th scope="col"></th>{models.map(m => <th scope="col" key={m.code} className={m.highlight ? "hl" : undefined}>{m.code}<br /><span style={{ textTransform: "none", letterSpacing: 0, fontWeight: 500 }}>{m.fullName}</span></th>)}</tr></thead>
            <tbody>
              {labels.map(l => (
                <tr key={l}><th scope="row">{l}</th>{models.map(m => { const r = m.rows.find(x => x.label === l); return <td key={m.code} className={m.highlight ? "hl" : undefined}>{r ? (r.value ?? <Ph>TO CONFIRM</Ph>) : "-"}</td>; })}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>
      <Band light={false} style={{ background: "var(--night)" }}>
        <p className="eyebrow rv">What you get</p>
        <Split>Everything but <em>the parking spot.</em></Split>
        <div className="cards3 rv dark-cards">
          {GET.map(([h, p]) => <div className="card-l" key={h}><h3>{h}</h3><p>{h.startsWith("Backpack") ? `Add hologram backpacks and earn at ${inr(content.backpack.pricePerDevicePerDay)} per device per day.` : p}</p></div>)}
        </div>
      </Band>
      <Band>
        <p className="eyebrow rv">Our partners</p>
        <Split>Franchisees <em>already with us.</em></Split>
        <div className="cards3 rv">
          {partners.length ? partners.map(p => (
            <div className="card-l" key={p.name}>
              {p.photo && <img src={p.photo.src} alt={p.name} width={p.photo.width} height={p.photo.height} loading="lazy" style={{ borderRadius: 12, marginBottom: 14, aspectRatio: "4/3", objectFit: "cover", width: "100%" }} />}
              <h3>{p.name}</h3><p>{p.city} · {p.model}</p>
            </div>
          )) : [1, 2, 3].map(i => <div className="slot-empty" key={i}><span className="ph">[Franchise partner {i}: photo, name, city]</span></div>)}
        </div>
        <div className="cards3 rv" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))" }}>
          {gallery.map((g, i) => g.src
            ? (g.kind === "video" ? <video key={i} src={g.src} muted loop playsInline autoPlay preload="none" aria-label={g.caption} style={{ borderRadius: 16, width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />
              : <img key={i} src={g.src} alt={g.caption} loading="lazy" style={{ borderRadius: 16, width: "100%", aspectRatio: "4/5", objectFit: "cover" }} />)
            : <div className="slot-empty" key={i} style={{ aspectRatio: "4/5" }}><span className="ph">[{g.caption} {i + 1}]</span></div>)}
        </div>
      </Band>
      <Band id="apply" style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ display: "grid", gap: "clamp(30px,5vw,70px)", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", alignItems: "start" }}>
          <div>
            <p className="eyebrow rv">Apply</p>
            <Split>Tell us about <em>your city.</em></Split>
            <p className="lede rv" style={{ marginTop: 16 }}>Share your city, the vehicle you have or plan to buy, and the model you prefer. Our franchise team will call you back within one working day.</p>
          </div>
          <div className="rv"><Suspense fallback={<div className="panel" style={{ minHeight: 480 }} />}><ContactForm defaultTopic="Franchise" /></Suspense></div>
        </div>
      </Band>
    </>
  );
}
