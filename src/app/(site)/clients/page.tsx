import type { Metadata } from "next";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Clients",
  description: "Shopping malls, fashion brands, two-wheeler and car dealers, builders and Wonderla have advertised on Sisdial LED hologram vehicles across Andhra Pradesh and Telangana.",
  alternates: { canonical: "/clients" },
};

export default async function ClientsPage() {
  const { clients } = await getContent();
  const groups = [
    { title: "Shopping malls & retail", list: clients.filter(c => c.kind === "brand" && /mall|silk|mart|fashion/i.test(c.sector)) },
    { title: "Vehicle dealers", list: clients.filter(c => c.kind === "dealer") },
    { title: "More brands", list: clients.filter(c => c.kind === "brand" && !/mall|silk|mart|fashion/i.test(c.sector)) },
  ].filter(g => g.list.length);
  return (
    <>
      <PageHero eyebrow="Our clients" crumbs={[{ name: "Clients", path: "/clients" }]}
        title={<>Brands that ride <em>with Sisdial.</em></>}
        lede={`${clients.length} brands have taken their ads across the city with us. Vehicle brands shown are campaigns for their local dealers.`} />
      {groups.map(g => (
        <Band key={g.title} style={{ paddingBottom: 0 }}>
          <h2 className="rv" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)" }}>{g.title}</h2>
          <ul className="logo-grid rv" style={{ listStyle: "none", padding: 0 }}>
            {g.list.map(c => (
              <li key={c.name} className="logo-tile" title={c.name}>
                <div style={{ display: "grid", gap: 8, justifyItems: "center", textAlign: "center" }}>
                  <img src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" />
                  <small style={{ fontSize: ".7rem", color: "var(--muted)" }}>{c.sector}</small>
                </div>
              </li>
            ))}
          </ul>
        </Band>
      ))}
      <div className="light" style={{ height: "clamp(70px,10vw,120px)" }} />
    </>
  );
}
