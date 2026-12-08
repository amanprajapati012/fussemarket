import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/real-estate/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/real-estate/DevelopmentProcess";
import Hero from "@/app/src/components/industries/real-estate/Hero";
import OurServices from "@/app/src/components/industries/real-estate/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/real-estate/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Real Estate Software & Property Portals",
  description: "Property listing portals, real estate CRM and management platforms that generate and convert leads.",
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
      <RelatedIndustries current="real-estate" />
      <CTA />
    </>
  );
}
