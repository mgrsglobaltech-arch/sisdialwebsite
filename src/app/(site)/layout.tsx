import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { getContent } from "@/content";
import { Header } from "@/components/Header";
import { Footer, WhatsApp } from "@/components/Footer";
import { Sprite } from "@/components/Sprite";
import { Intro, INTRO_HEAD } from "@/components/Intro";
import { SiteEffects } from "@/components/SiteEffects";
import { Analytics } from "@/components/Analytics";
import { JsonLd, organizationLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { fontVars } from "@/lib/fonts";
import "./globals.css";


const DESCRIPTION = "LED hologram ad vehicles and 3D hologram backpacks across Andhra Pradesh & Telangana. From ₹1,000 per vehicle per day, with daily GPS video proof.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "LED Hologram Vehicle Advertising in Hyderabad, Vizag & Tirupati | Sisdial", template: "%s | Sisdial" },
  description: DESCRIPTION,
  keywords: ["LED hologram vehicle advertising", "vehicle advertising", "3D hologram advertising", "LED van advertising", "mobile billboard", "truck advertising", "mobile LED screen van", "hologram backpack advertising", "walking billboard", "outdoor advertising Hyderabad", "vehicle advertising Visakhapatnam", "vehicle advertising Tirupati", "mobile van advertising Andhra Pradesh", "Telangana advertising", "ad vehicle franchise"],
  applicationName: "Sisdial",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "website", siteName: "Sisdial", locale: "en_IN", url: "/", title: "Your ad, on the move · LED hologram vehicle advertising by Sisdial", description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: "Your ad, on the move · Sisdial", description: DESCRIPTION },
  other: { "geo.region": "IN-TG", "geo.placename": "Hyderabad", "geo.position": "17.420368;78.443569", ICBM: "17.420368, 78.443569" },
};

export const viewport: Viewport = { themeColor: "#0A0C0F" };

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  return (
    <html lang="en-IN" className={fontVars} suppressHydrationWarning>
      <head>
        {/* Content hidden for reveal animations stays visible when JavaScript is off. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Sprite />
        <Intro />
        <Header />
        <main id="main">{children}</main>
        <Footer content={content} />
        <WhatsApp number={content.settings.whatsapp.number} />
        <div className="grain" aria-hidden="true" />
        <div className="cursor" aria-hidden="true"><i className="cring" /><i className="cdot" /></div>
        <JsonLd data={organizationLd(content)} />
        <Suspense fallback={null}><SiteEffects /></Suspense>
        <Analytics />
      </body>
    </html>
  );
}
