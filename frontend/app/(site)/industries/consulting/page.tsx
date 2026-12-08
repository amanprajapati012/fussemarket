import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/consulting/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/consulting/DevelopmentProcess";
import Hero from "@/app/src/components/industries/consulting/Hero";
import OurServices from "@/app/src/components/industries/consulting/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/consulting/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Consulting Firm Technology Solutions",
  description: "Websites, client portals and engagement-management tools for consulting firms.",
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
      <RelatedIndustries current="consulting" />
      <CTA />
    </>
  );
}
