import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/e-commerce-solution/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/e-commerce-solution/DevelopmentProcess";
import Hero from "@/app/src/components/industries/e-commerce-solution/Hero";
import OurServices from "@/app/src/components/industries/e-commerce-solution/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/e-commerce-solution/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "E-Commerce Development Solutions",
  description: "Custom e-commerce websites, marketplaces and checkout platforms built to convert, scale and integrate with your business systems.",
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
      <RelatedIndustries current="e-commerce-solution" />
      <CTA />
    </>
  );
}
