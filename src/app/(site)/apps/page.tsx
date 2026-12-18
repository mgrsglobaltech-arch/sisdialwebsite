import type { Metadata } from "next";
import { getContent } from "@/content";
import { PageHero } from "@/components/PageHero";
import { Apps } from "@/components/home/Apps";

export const metadata: Metadata = {
  title: "Sisdial Apps for Advertisers, Franchisees & Drivers",
  description: "Three apps, one network: Sisdial for advertisers and influencers, Sisdial Franchise for vehicle owners, and Sisdial Driver for proof-of-play videos. Coming soon on Android and iOS.",
  alternates: { canonical: "/apps" },
};

export default async function AppsPage() {
  const content = await getContent();
  return (
    <>
      <PageHero eyebrow="Apps" crumbs={[{ name: "Apps", path: "/apps" }]} title={<>Book, track and <em>prove it.</em></>}
        lede="Book vehicles on a map, follow your campaign live and get daily proof videos. Coming soon on Android and iOS." />
      <Apps content={content} />
    </>
  );
}
