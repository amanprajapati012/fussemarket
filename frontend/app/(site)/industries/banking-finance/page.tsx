import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/banking-finance/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/banking-finance/DevelopmentProcess";
import Hero from "@/app/src/components/industries/banking-finance/Hero";
import OurServices from "@/app/src/components/industries/banking-finance/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/banking-finance/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Banking & Finance Software Solutions",
  description: "Digital banking, payments, lending and fintech platforms built with security, scalability and compliance in mind.",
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
      <RelatedIndustries current="banking-finance" />
      <CTA />
    </>
  );
}
