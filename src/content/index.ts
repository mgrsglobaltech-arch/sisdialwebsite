import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";
import { seed } from "./seed";
import type { Client, Content, Package } from "./types";

export type { Content } from "./types";
export const CONTENT_TAG = "content";

const QUERY = `{
  "settings": *[_type == "siteSettings"][0]{ stats, phone, emails, whatsapp, offices, social, apps, gstNote, walletNote, networkNote, visionStatement, eveningHours },
  "cities": *[_type == "city"] | order(live desc, order asc){ "slug": slug.current, name, state, tier, lat, lng, vehicles, routes, live },
  "packages": *[_type == "package"] | order(order asc){ key, name, word, slot, description, durations, pricingKind, amount, fixedLabel, examples, extras, note, accent, background, order },
  "backpack": *[_type == "siteSettings"][0].backpack,
  "franchiseModels": *[_type == "franchiseModel"] | order(order asc){ code, fullName, rows, highlight, order },
  "franchisePartners": *[_type == "franchisePartner"] | order(name asc){ name, city, model,
    "photo": select(defined(photo.asset) => { "src": photo.asset->url, "width": photo.asset->metadata.dimensions.width, "height": photo.asset->metadata.dimensions.height }, null) },
  "clients": *[_type == "client" && defined(logo.asset)] | order(order asc){ name, kind, sector, link, order, onScreens, screenBackground, glow, darkScreen,
    "logo": { "src": logo.asset->url, "width": logo.asset->metadata.dimensions.width, "height": logo.asset->metadata.dimensions.height, "alt": name } },
  "services": *[_type == "service"] | order(order asc){ name, description },
  "gallery": *[_type == "galleryItem"] | order(order asc){ kind, caption, city,
    "src": coalesce(video.asset->url, image.asset->url), "poster": poster.asset->url },
  "faqs": *[_type == "faq"] | order(order asc){ question, answer },
  "legal": *[_type == "legalPage"]{ "slug": slug.current, title, updated, intro, sections }
}`;

type Raw = Omit<Content, "packages"> & {
  packages: (Omit<Package, "pricing"> & { pricingKind: "perDay" | "fixed"; amount: number | null; fixedLabel: string | null; examples: { days: number; total: number | null }[] | null })[];
};

const pick = <T,>(value: T | null | undefined, fallback: T): T =>
  value == null || (Array.isArray(value) && value.length === 0) ? fallback : value;

async function fromSanity(): Promise<Content> {
  const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" });
  const raw = await client.fetch<Raw>(QUERY);
  const packages: Package[] = (raw.packages ?? []).map(({ pricingKind, amount, fixedLabel, examples, ...p }) => ({
    ...p,
    pricing: pricingKind === "fixed" ? { kind: "fixed", amount, label: fixedLabel ?? "" } : { kind: "perDay", amount, examples: examples ?? [] },
  }));
  return {
    settings: { ...seed.settings, ...(raw.settings ?? {}) },
    cities: pick(raw.cities, seed.cities),
    packages: pick(packages, seed.packages),
    backpack: { ...seed.backpack, ...(raw.backpack ?? {}) },
    franchiseModels: pick(raw.franchiseModels, seed.franchiseModels),
    franchisePartners: raw.franchisePartners ?? [],
    clients: pick(raw.clients as Client[], seed.clients),
    services: pick(raw.services, seed.services),
    gallery: pick(raw.gallery, seed.gallery),
    faqs: pick(raw.faqs, seed.faqs),
    legal: pick(raw.legal, seed.legal),
  };
}

/** All site content. Cached; a Sanity publish webhook calls /api/revalidate to refresh it. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!sanityConfigured) return seed;
  try {
    return await fromSanity();
  } catch (err) {
    console.error("Sanity fetch failed, using seed content", err);
    return seed;
  }
}
