import type { Content } from "@/content/types";
import { SITE_URL } from "./site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function organizationLd(c: Content) {
  const s = c.settings;
  const org = `${SITE_URL}/#org`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": org, name: "Sisdial Private Limited", alternateName: ["Sisdial Group", "Sisdial"],
        url: `${SITE_URL}/`, logo: `${SITE_URL}/brand/sisdial-logo.png`, email: s.emails.sales, telephone: s.phone.tel,
        sameAs: [s.social.instagram, s.social.facebook, s.social.youtube],
        areaServed: [{ "@type": "State", name: "Andhra Pradesh" }, { "@type": "State", name: "Telangana" }],
      },
      ...s.offices.filter(o => !o.soon).map(o => ({
        "@type": "ProfessionalService", "@id": `${SITE_URL}/#${o.city.toLowerCase()}`, name: `Sisdial ${o.label}, ${o.city}`, parentOrganization: { "@id": org },
        url: `${SITE_URL}/contact`, image: `${SITE_URL}/brand/sisdial-logo.png`, telephone: o.phones[0]?.replace(/\s/g, ""), priceRange: "₹₹",
        address: { "@type": "PostalAddress", streetAddress: o.address, addressLocality: o.city, addressRegion: o.state, postalCode: o.pincode, addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: o.lat, longitude: o.lng },
        areaServed: c.cities.filter(x => x.live).map(x => ({ "@type": "City", name: x.name })),
      })),
      {
        "@type": "Service", serviceType: "3D branding vehicle advertising", provider: { "@id": org },
        areaServed: c.cities.map(x => ({ "@type": "City", name: x.name })),
        offers: c.packages.filter(p => p.pricing.amount != null).map(p => ({
          "@type": "Offer", name: p.name, priceCurrency: "INR", price: p.pricing.amount,
          priceSpecification: { "@type": "UnitPriceSpecification", price: p.pricing.amount, priceCurrency: "INR", unitText: "per vehicle per day", valueAddedTaxIncluded: false },
        })),
      },
      {
        "@type": "Service", serviceType: "3D backpack advertising", provider: { "@id": org },
        offers: { "@type": "Offer", priceCurrency: "INR", price: c.backpack.pricePerDevicePerDay, priceSpecification: { "@type": "UnitPriceSpecification", price: c.backpack.pricePerDevicePerDay, priceCurrency: "INR", unitText: "per device per day", valueAddedTaxIncluded: false } },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: "Sisdial", inLanguage: "en-IN", publisher: { "@id": org } },
    ],
  };
}

export function faqLd(c: Content) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: c.faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}
