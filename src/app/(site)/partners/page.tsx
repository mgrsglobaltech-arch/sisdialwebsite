import type { Metadata } from "next";
import { Suspense } from "react";
import { getContent } from "@/content";
import { PageHero, Band } from "@/components/PageHero";
import { Influencers } from "@/components/home/Influencers";
import { ContactForm } from "@/components/ContactForm";
import { Ph } from "@/components/Sprite";
import { Split } from "@/components/Split";

export const metadata: Metadata = {
  title: "Influencer & Freelancer Partner Programme",
  description: "Creators with 50K+ followers and freelance marketers: offer clients an Instagram post plus a Sisdial LED vehicle ad from ₹1,000, and earn commission on every booking.",
  alternates: { canonical: "/partners" },
};

export default async function PartnersPage() {
  const content = await getContent();
  const pct = content.settings.influencerCommissionPct;
  const steps = [
    ["Sign up in the Sisdial app", "Create your partner profile and get your referral code and link."],
    ["Bring a brand", "Offer the combo: one day on your page plus one day on a Sisdial vehicle, from ₹1,000."],
    ["They book with your code", "The client books in the app or through our team using your code or link."],
    ["You earn", <>Earn {pct == null ? <Ph>X%</Ph> : `${pct}%`} on every booking. Track it in the app.</>],
  ] as const;
  return (
    <>
      <PageHero eyebrow="Influencers & freelancers" crumbs={[{ name: "Partners", path: "/partners" }]}
        title={<>Bring a brand. <em>Earn on every booking.</em></>}
        lede="For creators with 50K+ followers and freelance marketers in Andhra Pradesh and Telangana." />
      <Influencers content={content} />
      <Band>
        <p className="eyebrow rv">How it works</p>
        <Split>Four steps <em>to your first payout.</em></Split>
        <ol className="cards3 rv" style={{ listStyle: "none", padding: 0 }}>
          {steps.map(([h, p], i) => <li className="card-l" key={h}><p className="eyebrow" style={{ marginBottom: 6 }}>0{i + 1}</p><h3>{h}</h3><p>{p}</p></li>)}
        </ol>
      </Band>
      <Band id="apply" style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ display: "grid", gap: "clamp(30px,5vw,70px)", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", alignItems: "start" }}>
          <div><p className="eyebrow rv">Join</p><Split>Become a <em>Sisdial partner.</em></Split>
            <p className="lede rv" style={{ marginTop: 16 }}>Tell us your Instagram or YouTube handle and follower count in the message. We&rsquo;ll set you up before the app launches.</p></div>
          <div className="rv"><Suspense fallback={<div className="panel" style={{ minHeight: 480 }} />}><ContactForm defaultTopic="Influencer / partner" /></Suspense></div>
        </div>
      </Band>
    </>
  );
}
