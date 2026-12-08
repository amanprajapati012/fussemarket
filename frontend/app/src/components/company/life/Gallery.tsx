"use client";

import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

// Add your own photos to /public/life/ with these file names (or change the paths).
// Until a photo exists, a soft gradient placeholder is shown.
const moments = [
  { title: "Team celebrations", image: "/life/celebration.jpg", span: "md:col-span-2 md:row-span-2" },
  { title: "Workshops & learning", image: "/life/workshop.jpg", span: "" },
  { title: "Office life", image: "/life/office.jpg", span: "" },
  { title: "Festivals", image: "/life/festival.jpg", span: "" },
  { title: "Team outings", image: "/life/outing.jpg", span: "md:col-span-2" },
];

export default function Gallery() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Moments</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Life beyond{" "}
            <span className="text-brand-gradient">the screen.</span>
          </h2>
        </div>

        <div className="mt-12 grid auto-rows-[200px] gap-4 md:grid-cols-4">
          {moments.map((moment) => (
            <div
              key={moment.title}
              className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--gradient-soft)] ${moment.span}`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-[var(--brand-pink-light)]">
                <Camera className="h-10 w-10 opacity-60" strokeWidth={1.3} />
              </div>

              <img
                src={moment.image}
                alt={moment.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm font-semibold text-white">{moment.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--gradient-soft)] p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">Want to be part of the team?</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">See current openings or send us your resume.</p>
          </div>
          <Link href="/careers" className="btn-brand shrink-0">
            View Careers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
