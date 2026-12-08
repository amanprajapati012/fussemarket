import type { Metadata } from "next";

import HiringProcess from "@/app/src/components/company/careers/HiringProcess";
import Openings from "@/app/src/components/company/careers/Openings";
import WhyJoin from "@/app/src/components/company/careers/WhyJoin";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Fusse Market. Explore open roles in engineering, design, marketing, quality and business development.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join our growing team"
        description="We are always looking for curious, driven people who want to build meaningful technology."
      />
      <WhyJoin />
      <Openings />
      <HiringProcess />
    </>
  );
}
