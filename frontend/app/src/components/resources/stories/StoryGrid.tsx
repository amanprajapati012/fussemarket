"use client";

import Link from "next/link";
import { Play } from "lucide-react";

import { webStories } from "@/app/src/data/resources";

export default function StoryGrid() {
  return (
    <section className="bg-[var(--background)] py-16 md:py-20">
      <div className="container-premium grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {webStories.map((story) => (
          <Link
            key={story.slug}
            href={`/web-stories/${story.slug}`}
            className="group relative flex aspect-[9/16] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-md)] transition-transform duration-300 hover:-translate-y-1.5"
            style={{ background: "var(--gradient-dark)" }}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--brand-pink)] opacity-30 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                <Play className="h-3 w-3" />
                {story.slides.length} slides
              </span>
              <p className="mt-3 text-xs font-semibold text-[var(--brand-pink-light)]">{story.category}</p>
              <h3 className="mt-1 text-lg font-semibold leading-snug text-white">{story.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
