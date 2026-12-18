import { getContent } from "@/content";
import { Hero } from "@/components/home/Hero";
import { DayToNight } from "@/components/home/DayToNight";
import { Packages } from "@/components/home/Packages";
import { Estimator } from "@/components/home/Estimator";
import { Backpacks } from "@/components/home/Backpacks";
import { Network } from "@/components/home/Network";
import { Clients } from "@/components/home/Clients";
import { Proof } from "@/components/home/Proof";
import { Franchise } from "@/components/home/Franchise";
import { Influencers } from "@/components/home/Influencers";
import { Apps } from "@/components/home/Apps";
import { Faq } from "@/components/home/Faq";
import { ContactSection } from "@/components/home/Contact";

export default async function Home() {
  const content = await getContent();
  return (
    <>
      <Hero content={content} />
      <DayToNight content={content} />
      <Packages content={content} />
      <Estimator content={content} />
      <Backpacks content={content} />
      <Network content={content} />
      <Clients content={content} />
      <Proof content={content} />
      <Franchise content={content} />
      <Influencers content={content} />
      <Apps content={content} />
      <Faq content={content} />
      <ContactSection content={content} />
    </>
  );
}
