import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import ArticleGrid from "@/app/src/components/resources/ArticleGrid";
import PageHero from "@/app/src/components/ui/PageHero";
import { caseStudies } from "@/app/src/data/resources";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "See how Fusse Market helps businesses solve real problems with software, cloud and digital solutions.",
};

export default function CaseStudyPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Real problems. Practical solutions."
        description="A closer look at how we approach projects and the results they deliver."
      />
      <ArticleGrid items={caseStudies} basePath="/case-study" emptyText="Case studies are coming soon." />
      <CTA />
    </>
  );
}
