import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ArticleLayout from "@/app/src/components/resources/ArticleLayout";
import { pressReleases } from "@/app/src/data/resources";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pressReleases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = pressReleases.find((entry) => entry.slug === slug);
  if (!item) return {};
  return { title: item.title, description: item.excerpt };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = pressReleases.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const related = pressReleases.filter((entry) => entry.slug !== slug).slice(0, 3);

  return (
    <ArticleLayout
      article={item}
      basePath="/press-release"
      backLabel="Back to press releases"
      related={related}
    />
  );
}
