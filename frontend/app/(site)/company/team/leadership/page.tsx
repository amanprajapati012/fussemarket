import type { Metadata } from "next";

import Leadership from "@/app/src/components/company/team/Leadership";
import Values from "@/app/src/components/company/team/Values";
import CTA from "@/app/src/components/Homepage/CTA";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Management Team",
  description: "Meet the leadership team guiding Fusse Market's technology, delivery and growth.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Management Team"
        title="Leadership you can rely on"
        description="Meet the people responsible for our vision, delivery quality and client relationships."
      />
      <Leadership />
      <Values />
      <CTA />
    </>
  );
}
