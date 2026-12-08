import type { Metadata } from "next";

import Sectors from "@/app/src/components/Homepage/Industries";
import DevelopmentProcess from "@/app/src/components/services/continuous-testing/DevelopmentProcess";
import Hero from "@/app/src/components/services/continuous-testing/Hero";
import OurServices from "@/app/src/components/services/continuous-testing/OurServices";
import WhyChooseFusseMarket from "@/app/src/components/services/continuous-testing/WhyChooseFusseMarket";
import Technologies from "@/app/src/components/services/Web-Development/Technologies";

export const metadata: Metadata = {
  title: "Continuous Testing Services",
  description: "Pipeline-integrated test automation, performance and security testing for faster, safer releases.",
};

export default function Page() {
  return (
    <>
      <Hero />
      <Technologies />
      <WhyChooseFusseMarket />
      <OurServices />
      <DevelopmentProcess />
      <Sectors />
    </>
  );
}
