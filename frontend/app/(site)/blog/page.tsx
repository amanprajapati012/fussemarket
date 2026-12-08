import type { Metadata } from "next";

import CTA from "@/app/src/components/Homepage/CTA";
import BlogList from "@/app/src/components/resources/blog/BlogList";
import PageHero from "@/app/src/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on web development, cloud, DevOps, testing and digital marketing from the Fusse Market team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Ideas worth sharing"
        description="Practical articles on software, cloud, quality and growth."
      />
      <BlogList />
      <CTA />
    </>
  );
}
