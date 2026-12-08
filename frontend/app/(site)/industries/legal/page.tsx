import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/legal/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/legal/DevelopmentProcess";
import Hero from "@/app/src/components/industries/legal/Hero";
import OurServices from "@/app/src/components/industries/legal/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/legal/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Legal Technology Solutions",
  description: "Case management, client portals and document automation for law firms and legal-service providers.",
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
      <RelatedIndustries current="legal" />
      <CTA />
    </>
  );
}
