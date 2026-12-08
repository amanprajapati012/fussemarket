import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import StoryGrid from "@/app/src/components/resources/stories/StoryGrid";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Web Stories",
  description: "Quick, visual stories on web, cloud, quality and digital growth from Fusse Market.",
};

export default function WebStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Web Stories"
        title="Learn something in a minute"
        description="Short, swipeable stories on technology and growth."
      />
      <StoryGrid />
      <CTA />
    </>
  );
}
