"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { Story } from "@/app/src/data/resources";

export default function StoryViewer({ story }: { story: Story }) {
  const [index, setIndex] = useState(0);
  const last = story.slides.length - 1;

  const next = useCallback(() => setIndex((value) => Math.min(value + 1, last)), [last]);
  const prev = useCallback(() => setIndex((value) => Math.max(value - 1, 0)), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const slide = story.slides[index];

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[var(--surface-soft)] px-4 pb-10 pt-28">
      <div
        className="relative flex aspect-[9/16] w-full max-w-[380px] flex-col overflow-hidden rounded-[var(--radius-xl)] p-6 text-white shadow-[var(--shadow-lg)]"
        style={{ background: "var(--gradient-dark)" }}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--brand-pink)] opacity-30 blur-3xl" />

        {/* Progress */}
        <div className="relative flex gap-1.5" aria-hidden="true">
          {story.slides.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <span className={`block h-full bg-white transition-all duration-300 ${i <= index ? "w-full" : "w-0"}`} />
            </span>
          ))}
        </div>

        <div className="relative mt-4 flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--brand-pink-light)]">{story.category}</span>
          <Link href="/web-stories" aria-label="Close story" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25">
            <X className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative flex flex-1 flex-col justify-center" aria-live="polite">
          <h1 className="text-3xl font-semibold leading-tight">{slide.heading}</h1>
          <p className="mt-4 text-base leading-7 text-white/80">{slide.text}</p>
        </div>

        {index === last && (
          <Link href="/contact" className="btn-brand relative mb-4 w-full">
            Talk to our team
          </Link>
        )}

        <div className="relative flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <span className="text-xs text-white/60">
            {index + 1} / {story.slides.length}
          </span>

          <button
            type="button"
            onClick={next}
            disabled={index === last}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25 disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
