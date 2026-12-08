import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ChallengeSolution from "@/app/src/components/industries/media-entertainment/ChallengeSolution";
import DevelopmentProcess from "@/app/src/components/industries/media-entertainment/DevelopmentProcess";
import Hero from "@/app/src/components/industries/media-entertainment/Hero";
import OurServices from "@/app/src/components/industries/media-entertainment/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/industries/media-entertainment/WhyChooseFusseMarket";
import RelatedIndustries from "@/app/src/components/industries/RelatedIndustries";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Media & Entertainment Technology",
  description: "Content platforms, streaming and audience-engagement solutions for publishers, studios and creators.",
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
      <RelatedIndustries current="media-entertainment" />
      <CTA />
    </>
  );
}
