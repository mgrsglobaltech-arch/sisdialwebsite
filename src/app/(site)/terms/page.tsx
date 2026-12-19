import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for booking LED hologram vehicle and 3D hologram backpack advertising with Sisdial.",
  alternates: { canonical: "/terms" },
};

export default async function Page() {
  const page = (await getContent()).legal.find(l => l.slug === "terms");
  if (!page) notFound();
  return <Legal page={page} />;
}
