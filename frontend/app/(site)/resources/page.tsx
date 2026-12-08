import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ResourceHub from "@/app/src/components/resources/hub/ResourceHub";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Resources",
  description: "Blog articles, case studies, web stories and company news from Fusse Market.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Insights, stories and updates"
        description="Practical knowledge and real examples to help you make better technology decisions."
      />
      <ResourceHub />
      <CTA />
    </>
  );
}
