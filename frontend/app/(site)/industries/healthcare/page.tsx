import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/healthcare/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/healthcare/DevelopmentProcess";
import Hero from "@/app/src/components/industries/healthcare/Hero";
import OurServices from "@/app/src/components/industries/healthcare/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/healthcare/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Healthcare Software & Digital Solutions",
  description: "Secure patient portals, telemedicine, EHR integrations and healthcare platforms engineered for reliability and privacy.",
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
      <RelatedIndustries current="healthcare" />
      <CTA />
    </>
  );
}
