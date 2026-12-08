"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";

import { projects } from "@/app/src/data/projects";

export default function Projects() {
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.industry)))],
    [],
  );
  const [active, setActive] = useState("All");

  const visible = active === "All" ? projects : projects.filter((project) => project.industry === active);

  return (
    <section className="bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow">Portfolio</span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Selected work across{" "}
              <span className="text-brand-gradient">industries.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by industry">
            {industries.map((industry) => (
              <button
                key={industry}
                type="button"
                role="tab"
                aria-selected={active === industry}
                onClick={() => setActive(industry)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active === industry
                    ? "border-[var(--brand-pink)] bg-[var(--brand-pink)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article key={project.slug} className="premium-card group flex flex-col overflow-hidden p-0">
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--gradient-soft)]">
                <div className="absolute inset-0 flex items-center justify-center text-[var(--brand-pink-light)]">
                  <FolderKanban className="h-12 w-12 opacity-60" strokeWidth={1.3} />
                </div>

                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                )}

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)] shadow-[var(--shadow-sm)]">
                  {project.industry}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-[var(--brand-pink)]">{project.service}</p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[var(--surface-blue)] px-3 py-1 text-xs font-medium text-[var(--brand-blue)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/case-study" className="btn-outline-brand">
            Read Detailed Case Studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
