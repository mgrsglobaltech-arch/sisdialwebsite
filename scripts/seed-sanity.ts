/**
 * Writes sanity-seed.ndjson from src/content/seed.ts, ready for:
 *   npx sanity dataset import sanity-seed.ndjson production --replace
 * Client logos are uploaded from public/clients during the import.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { seed } from "../src/content/seed.ts";

const docs: object[] = [];
const { backpack, settings } = seed;
docs.push({ _id: "siteSettings", _type: "siteSettings", ...settings, offices: settings.offices.map((o, i) => ({ _key: `o${i}`, ...o })), apps: settings.apps.map(a => ({ _key: a.key, ...a })), backpack: { ...backpack, tiers: backpack.tiers.map((t, i) => ({ _key: `t${i}`, ...t })) } });
seed.cities.forEach((c, i) => docs.push({ _id: `city-${c.slug}`, _type: "city", ...c, slug: { _type: "slug", current: c.slug }, order: i + 1, routes: c.routes.map((r, k) => ({ _key: `r${k}`, ...r })) }));
seed.packages.forEach(({ pricing, ...p }) => docs.push({
  _id: `package-${p.key}`, _type: "package", ...p, pricingKind: pricing.kind, amount: pricing.amount,
  ...(pricing.kind === "fixed" ? { fixedLabel: pricing.label } : { examples: pricing.examples.map((e, k) => ({ _key: `e${k}`, ...e })) }),
}));
seed.franchiseModels.forEach(m => docs.push({ _id: `franchise-${m.code.toLowerCase()}`, _type: "franchiseModel", ...m, rows: m.rows.map((r, k) => ({ _key: `r${k}`, ...r })) }));
seed.clients.forEach(({ logo, ...c }) => docs.push({
  _id: `client-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, _type: "client", ...c,
  logo: { _type: "image", _sanityAsset: `image@file://${resolve("public", logo.src.slice(1))}` },
}));
seed.services.forEach((s, i) => docs.push({ _id: `service-${i + 1}`, _type: "service", ...s, order: i + 1 }));
seed.faqs.forEach((f, i) => docs.push({ _id: `faq-${i + 1}`, _type: "faq", ...f, order: i + 1 }));
seed.legal.forEach(l => docs.push({ _id: `legal-${l.slug}`, _type: "legalPage", ...l, slug: { _type: "slug", current: l.slug }, sections: l.sections.map((s, k) => ({ _key: `s${k}`, ...s })) }));

writeFileSync("sanity-seed.ndjson", docs.map(d => JSON.stringify(d)).join("\n") + "\n");
console.log(`Wrote ${docs.length} documents to sanity-seed.ndjson`);
