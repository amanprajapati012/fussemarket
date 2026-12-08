import type { Metadata } from "next";

import CompanyLinks from "@/app/src/components/company/hub/CompanyLinks";
import CTA from "@/app/src/components/Homepage/CTA";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Company",
  description: "Learn about Fusse Market: our story, leadership, culture, clients, careers and brand.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="The team behind Fusse Market"
        description="Everything about who we are, how we work and how to get in touch."
      />
      <CompanyLinks />
      <CTA />
    </>
  );
}
