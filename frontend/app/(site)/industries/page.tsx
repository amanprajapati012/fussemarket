import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import Hero from "@/app/src/components/industries/hub/Hero";
import IndustryGrid from "@/app/src/components/industries/hub/IndustryGrid";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Software and digital solutions for healthcare, banking, education, retail, manufacturing, logistics, real estate, government and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <Hero />
      <IndustryGrid />
      <CTA />
    </>
  );
}
