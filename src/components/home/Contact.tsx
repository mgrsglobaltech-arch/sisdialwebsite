import { Suspense } from "react";
import type { Content } from "@/content/types";
import { ContactForm } from "@/components/ContactForm";
import { Split } from "@/components/Split";

/** "More from Sisdial Group" service pills and the enquiry form. */
export function ContactSection({ content, title = true }: { content: Content; title?: boolean }) {
  const s = content.settings;
  return (
    <section className="light" id="contact" style={{ padding: "clamp(80px,12vw,140px) 0" }}>
      <div className="wrap" style={{ display: "grid", gap: "clamp(40px,6vw,80px)", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", alignItems: "start" }}>
        <div>
          <p className="eyebrow rv">Talk to us</p>
          {title && <Split>Tell us where <em>you want to be seen.</em></Split>}
          <p className="lede rv" style={{ marginTop: 16 }}>Call <a href={`tel:${s.phone.tel}`} style={{ fontWeight: 600 }}>{s.phone.display}</a>, WhatsApp <a href={`https://wa.me/${s.whatsapp.number}`} style={{ fontWeight: 600 }} rel="noopener">{s.whatsapp.display}</a>, write to <a href={`mailto:${s.emails.sales}`} style={{ fontWeight: 600 }}>{s.emails.sales}</a>, or send the form.</p>
          <div className="rv" style={{ marginTop: 34 }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>More from Sisdial Group</p>
            <ul style={{ display: "flex", flexWrap: "wrap", gap: 10, listStyle: "none", padding: 0 }}>
              {content.services.map(x => <li key={x.name} className="pill" title={x.description}>{x.name}</li>)}
            </ul>
          </div>
        </div>
        <div className="rv">
          <Suspense fallback={<div className="panel" style={{ minHeight: 480 }} />}><ContactForm /></Suspense>
        </div>
      </div>
    </section>
  );
}
