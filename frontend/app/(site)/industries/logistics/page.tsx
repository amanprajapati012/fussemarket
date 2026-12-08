import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/logistics/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/logistics/DevelopmentProcess";
import Hero from "@/app/src/components/industries/logistics/Hero";
import OurServices from "@/app/src/components/industries/logistics/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/logistics/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Logistics & Transportation Software",
  description: "Shipment tracking, fleet, warehouse and delivery-management solutions for logistics and transport companies.",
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
      <RelatedIndustries current="logistics" />
      <CTA />
    </>
  );
}
