import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/retail/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/retail/DevelopmentProcess";
import Hero from "@/app/src/components/industries/retail/Hero";
import OurServices from "@/app/src/components/industries/retail/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/retail/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Retail & Consumer Goods Technology",
  description: "POS, inventory, omnichannel and loyalty solutions that connect stores, e-commerce and customers.",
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
      <RelatedIndustries current="retail" />
      <CTA />
    </>
  );
}
