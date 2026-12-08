"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { industries } from "@/app/src/data/industries";

export default function IndustryGrid() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24 lg:py-28">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Sectors</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Pick your industry,{" "}
            <span className="text-brand-gradient">see how we help.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            Each industry page explains the challenges we commonly solve, the services we offer and how a project with us works.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.slug}
                href={industry.href}
                className="premium-card group relative flex min-h-[300px] flex-col overflow-hidden p-0"
              >
                <div className="relative h-40 overflow-hidden bg-[var(--gradient-soft)]">
                  <div className="absolute inset-0 flex items-center justify-center text-[var(--brand-pink-light)]">
                    <Icon className="h-14 w-14 opacity-60" strokeWidth={1.3} />
                  </div>

                  <img
                    src={encodeURI(industry.image)}
                    alt={industry.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[var(--brand-pink)] shadow-[var(--shadow-sm)]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{industry.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">{industry.short}</p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-pink)] transition-all duration-300 group-hover:gap-2.5">
                    Explore {industry.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
