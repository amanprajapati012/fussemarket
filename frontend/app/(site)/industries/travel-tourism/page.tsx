import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/travel-tourism/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/travel-tourism/DevelopmentProcess";
import Hero from "@/app/src/components/industries/travel-tourism/Hero";
import OurServices from "@/app/src/components/industries/travel-tourism/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/travel-tourism/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Travel & Tourism Software Solutions",
  description: "Booking engines, itinerary builders and hospitality systems that help travel businesses grow.",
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
      <RelatedIndustries current="travel-tourism" />
      <CTA />
    </>
  );
}
