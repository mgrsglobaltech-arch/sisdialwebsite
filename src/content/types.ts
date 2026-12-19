/**
 * Content types for the whole site. Every value here is editable in Sanity Studio (see src/sanity/schemas).
 * A value of `null` means the client has not supplied it yet: the UI shows a yellow [PLACEHOLDER] for it.
 */

export type Img = { src: string; width: number; height: number; alt?: string };

export type Office = {
  label: string; // e.g. "Head Office"
  city: string;
  address: string;
  pincode: string;
  state: string;
  phones: string[];
  lat: number;
  lng: number;
  /** Not open yet: shown as "Coming soon", without address or phones. */
  soon?: boolean;
};

export type SiteSettings = {
  stats: { vehicles: number; cities: number; arriving: number; arrivingLabel: string };
  phone: { display: string; tel: string };
  emails: { sales: string; support: string };
  whatsapp: { display: string; number: string };
  offices: Office[];
  social: { facebook: string; instagram: string; youtube: string };
  apps: { key: "sisdial" | "franchise" | "driver"; name: string; audience: string; android: string | null; ios: string | null }[];
  gstNote: string;
  walletNote: string;
  networkNote: string;
  visionStatement: string | null;
  /** Evening hours by city tier, e.g. Tier 1 & 2: 5 PM – 10 PM. */
  eveningHours: { tiers: string; hours: string }[];
};

/** A named stop on a route, placed on the map when the city is zoomed in. */
export type Stop = { name: string; lat: number; lng: number };
/** Franchise model of the vehicle on this route. */
export type FranchiseCode = "FOFO" | "FOCO" | "FICO";
/** A booked period on a vehicle (YYYY-MM-DD, inclusive). Shared bookings use some of the 10 evening slots; solo takes the whole evening. */
export type Booking = { from: string; to: string; type: "shared" | "solo"; slots?: number | null };
export type Route = { name: string; areas: string | null; stops?: Stop[] | null; model?: FranchiseCode | null; booked?: Booking[] | null };

export type City = {
  slug: string;
  name: string;
  state: "Andhra Pradesh" | "Telangana";
  tier: 1 | 2 | 3 | 4;
  lat: number;
  lng: number;
  vehicles: number;
  routes: Route[];
  live: boolean;
};

export type Package = {
  key: "static" | "multi" | "dedicated" | "classifieds";
  name: string;
  word: string; // big background word in the slider
  slot: string; // "Evening · 3D display"
  description: string;
  durations: string[];
  pricing:
    | { kind: "perDay"; amount: number | null; examples: { days: number; total: number | null }[] }
    | { kind: "fixed"; amount: number | null; label: string };
  extras: string | null;
  /** A short line under the price, e.g. how packages compare with the daily rate. */
  note?: string | null;
  accent: string;
  background: string;
  order: number;
};

export type BackpackOffer = {
  pricePerDevicePerDay: number;
  /** Book at least this many days before the campaign starts. */
  leadDays: number;
  /** Cities to name for on-request bookings, beyond the tiers. */
  onRequest: string;
  tiers: { name: string; cities: string; minimum: number }[];
};

export type FranchiseModel = {
  code: string;
  fullName: string;
  rows: { label: string; value: string | null }[];
  highlight: boolean;
  order: number;
};

export type FranchisePartner = { name: string; city: string; model: string; photo: Img | null };

export type Client = {
  name: string;
  kind: "dealer" | "brand";
  sector: string;
  logo: Img;
  link: string | null;
  order: number;
  /** Show this client's logo as an ad on the 3D branding vehicles and 3D backpacks. */
  onScreens: boolean;
  /** Screen background behind the logo, and the light it throws (CSS colours). */
  screenBackground: string;
  glow: string;
  darkScreen: boolean;
};

export type Service = { name: string; description: string };

export type GalleryItem = { kind: "image" | "video"; src: string | null; caption: string; city: string | null; poster?: string | null };

export type Faq = { question: string; answer: string };

export type LegalSection = { heading: string; body: string[] };
export type LegalPage = { slug: "privacy" | "terms" | "refund-policy"; title: string; updated: string; intro: string; sections: LegalSection[] };

export type Content = {
  settings: SiteSettings;
  cities: City[];
  packages: Package[];
  backpack: BackpackOffer;
  franchiseModels: FranchiseModel[];
  franchisePartners: FranchisePartner[];
  clients: Client[];
  services: Service[];
  gallery: GalleryItem[];
  faqs: Faq[];
  legal: LegalPage[];
};
