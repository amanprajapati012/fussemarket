import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/it-saas/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/it-saas/DevelopmentProcess";
import Hero from "@/app/src/components/industries/it-saas/Hero";
import OurServices from "@/app/src/components/industries/it-saas/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/it-saas/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "IT & SaaS Product Development",
  description: "SaaS product engineering, API platforms and cloud DevOps for technology companies.",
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
      <RelatedIndustries current="it-saas" />
      <CTA />
    </>
  );
}
