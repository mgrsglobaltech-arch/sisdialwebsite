import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sisdial Private Limited collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default async function Page() {
  const page = (await getContent()).legal.find(l => l.slug === "privacy");
  if (!page) notFound();
  return <Legal page={page} />;
}
