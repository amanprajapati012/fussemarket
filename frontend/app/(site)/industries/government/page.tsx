import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/government/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/government/DevelopmentProcess";
import Hero from "@/app/src/components/industries/government/Hero";
import OurServices from "@/app/src/components/industries/government/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/government/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Government & Public Sector Solutions",
  description: "Citizen portals, e-governance workflows and secure data platforms for government and public institutions.",
};

export default function Page() {
  return (
    <>
      <Hero />
      <ChallengeSolution />
      <OurServices />
      <WhyChooseFusseMarket />
      <DevelopmentProcess />
      <Technologies />
      <RelatedIndustries current="government" />
      <CTA />
    </>
  );
}
