import type { Metadata } from "next";

import ClientLogos from "@/app/src/components/company/portfolio/ClientLogos";
import Projects from "@/app/src/components/company/portfolio/Projects";
import CTA from "@/app/src/components/Homepage/CTA";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Clients & Portfolio",
  description: "Businesses we partner with and a selection of projects delivered across industries.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Clients & Portfolio"
        title="Work we are proud of"
        description="A look at the businesses we partner with and the digital products we have built for them."
      />
      <ClientLogos />
      <Projects />
      <CTA />
    </>
  );
}
