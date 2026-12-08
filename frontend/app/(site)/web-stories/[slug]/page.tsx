import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StoryViewer from "@/app/src/components/resources/stories/StoryViewer";
import { webStories } from "@/app/src/data/resources";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return webStories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = webStories.find((item) => item.slug === slug);
  if (!story) return {};
  return { title: story.title, description: story.slides[0]?.text };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const story = webStories.find((item) => item.slug === slug);
  if (!story) notFound();

  return <StoryViewer story={story} />;
}
