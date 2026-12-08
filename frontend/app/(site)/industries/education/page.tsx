import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/education/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/education/DevelopmentProcess";
import Hero from "@/app/src/components/industries/education/Hero";
import OurServices from "@/app/src/components/industries/education/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/education/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Education & E-Learning Software",
  description: "LMS, live class platforms, student portals and school ERP solutions that make learning engaging and administration simple.",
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
      <RelatedIndustries current="education" />
      <CTA />
    </>
  );
}
