import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "No cash refunds: cancelled bookings go to your Sisdial wallet, valid 3 months. Vehicle breakdown days are not counted.",
  alternates: { canonical: "/refund-policy" },
};

export default async function Page() {
  const page = (await getContent()).legal.find(l => l.slug === "refund-policy");
  if (!page) notFound();
  return <Legal page={page} />;
}
