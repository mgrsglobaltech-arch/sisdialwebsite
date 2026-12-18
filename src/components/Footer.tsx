import Link from "next/link";
import { cacheLife } from "next/cache";
import type { Content } from "@/content/types";
import { Split } from "@/components/Split";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ content }: { content: Content }) {
  const { settings: s, cities } = content;
  return (
    <footer className="foot" id="footer">
      <div className="wrap">
        <div className="cta">
          <Split>Let&rsquo;s put your brand <em>on the road.</em></Split>
          <div className="rv" style={{ display: "grid", gap: 10 }}>
            <a className="btn btn-green" href={`tel:${s.phone.tel}`}>Call {s.phone.display}</a>
            <a className="btn btn-ghost" href={`mailto:${s.emails.sales}`}>{s.emails.sales}</a>
          </div>
        </div>
        <div className="offices">
          {s.offices.map(o => (
            <div key={o.label}>
              <small>{o.label}</small><b>{o.city}</b>
              <p>{o.address}, {o.city}, {o.state} {o.pincode}<br />{o.phones.join(" · ")}</p>
            </div>
          ))}
        </div>
        <div className="areas">
          <small>Vehicle advertising in</small>
          <nav aria-label="Vehicle advertising cities">{cities.map(c => <Link key={c.slug} href="/#locations">{c.name}</Link>)}</nav>
          <small style={{ marginTop: 14 }}>Hologram backpack advertising in</small>
          <nav aria-label="Backpack advertising cities">{["Hyderabad", "Visakhapatnam", "Vijayawada", "Tirupati"].map(c => <Link key={c} href="/#backpacks">{c}</Link>)}</nav>
          <small style={{ marginTop: 14 }}>Sisdial</small>
          <nav aria-label="Pages">
            <Link href="/about">About</Link><Link href="/packages">Packages</Link><Link href="/franchise">Franchise</Link>
            <Link href="/partners">Influencers &amp; partners</Link><Link href="/clients">Clients</Link><Link href="/apps">Apps</Link><Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className="base">
          <span>© <Year /> Sisdial Private Limited · Moving billboards across Andhra Pradesh &amp; Telangana</span>
          <nav aria-label="Social and legal">
            <a href={s.social.facebook} rel="noopener">Facebook</a><a href={s.social.instagram} rel="noopener">Instagram</a><a href={s.social.youtube} rel="noopener">YouTube</a>
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refund-policy">Refund policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function WhatsApp({ number }: { number: string }) {
  return (
    <a className="wa" href={`https://wa.me/${number}`} aria-label="Chat with Sisdial on WhatsApp" rel="noopener">
      <svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c0-.2-.3-.3-.6-.4z" /></svg>
    </a>
  );
}
