import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/manufacturing/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/manufacturing/DevelopmentProcess";
import Hero from "@/app/src/components/industries/manufacturing/Hero";
import OurServices from "@/app/src/components/industries/manufacturing/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/manufacturing/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Manufacturing Software Solutions",
  description: "ERP, production, inventory and maintenance systems that improve visibility and reduce downtime for manufacturers.",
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
      <RelatedIndustries current="manufacturing" />
      <CTA />
    </>
  );
}
