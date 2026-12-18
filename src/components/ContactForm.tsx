"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export const TOPICS = ["Vehicle ads", "Backpack billboards", "Franchise", "Influencer / partner", "Other services", "Support"] as const;

/** Enquiry form. Posts to /api/contact, which emails the Sisdial team. Accepts ?topic= and ?message= to prefill. */
export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const params = useSearchParams();
  const topic = params.get("topic") || defaultTopic || "Vehicle ads";
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending"); setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="panel" role="status" style={{ textAlign: "center", padding: "48px 24px" }}>
        <p className="eyebrow">Thank you</p>
        <h3 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", marginTop: 8 }}>We&rsquo;ve got your message.</h3>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>Our team will call or email you within one working day.</p>
      </div>
    );
  }

  return (
    <form className="panel" onSubmit={submit} noValidate={false} style={{ display: "grid", gap: 18 }}>
      <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
        <div><label className="label" htmlFor="cf-name">Your name</label><input className="input" id="cf-name" name="name" required maxLength={100} autoComplete="name" /></div>
        <div><label className="label" htmlFor="cf-phone">Phone</label><input className="input" id="cf-phone" name="phone" type="tel" required pattern="[0-9+ \(\)\-]{8,20}" autoComplete="tel" inputMode="tel" /></div>
        <div><label className="label" htmlFor="cf-email">Email <small style={{ color: "var(--muted)", fontWeight: 500 }}>(optional)</small></label><input className="input" id="cf-email" name="email" type="email" maxLength={200} autoComplete="email" /></div>
        <div><label className="label" htmlFor="cf-city">City</label><input className="input" id="cf-city" name="city" maxLength={80} autoComplete="address-level2" /></div>
      </div>
      <div><label className="label" htmlFor="cf-topic">I&rsquo;m interested in</label>
        <select className="input" id="cf-topic" name="topic" defaultValue={TOPICS.includes(topic as (typeof TOPICS)[number]) ? topic : "Other services"}>
          {TOPICS.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div><label className="label" htmlFor="cf-message">Message</label><textarea className="input" id="cf-message" name="message" maxLength={2000} defaultValue={params.get("message") ?? ""} /></div>
      {/* Honeypot: people never see or fill this. */}
      <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="cf-company">Company website</label><input id="cf-company" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {state === "error" && <p role="alert" style={{ color: "#B42318", fontWeight: 600 }}>{error}</p>}
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <button className="btn btn-ink" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : <>Send enquiry <span className="arr">→</span></>}</button>
        <small style={{ color: "var(--muted)" }}>We reply within one working day. See our <a href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</a>.</small>
      </div>
    </form>
  );
}
