import type { Metadata } from "next";

import ArticleGrid from "@/app/src/components/resources/ArticleGrid";
import PageHero from "@/app/src/components/ui/PageHero";
import { pressReleases } from "@/app/src/data/resources";
import { site } from "@/app/src/data/site";

export const metadata: Metadata = {
  title: "Press Release",
  description: "Company news and announcements from Fusse Market.",
};

export default function PressReleasePage() {
  return (
    <>
      <PageHero
        eyebrow="Press Release"
        title="News and announcements"
        description={`For media enquiries, write to ${site.email}.`}
      />
      <ArticleGrid items={pressReleases} basePath="/press-release" emptyText="No press releases yet." />
    </>
  );
}
