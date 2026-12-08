"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getRelatedIndustries } from "@/app/src/data/industries";

export default function RelatedIndustries({ current }: { current: string }) {
  const related = getRelatedIndustries(current, 4);

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow">More Industries</span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Explore other sectors{" "}
              <span className="text-brand-gradient">we work with.</span>
            </h2>
          </div>

          <Link
            href="/industries"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-blue)] transition-all duration-300 hover:gap-3 hover:text-[var(--brand-pink)]"
          >
            View all industries
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.slug}
                href={industry.href}
                className="premium-card group flex flex-col p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                  {industry.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">
                  {industry.short}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-pink)] transition-all duration-300 group-hover:gap-2.5">
                  Learn more
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
