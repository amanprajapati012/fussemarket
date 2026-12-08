"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { industries } from "@/app/src/data/industries";

const points = [
  "Domain-aware design and engineering",
  "Secure, scalable and integration-ready",
  "One team from strategy to long-term support",
];

export default function Hero() {
  return (
    <section className="hero-background dot-grid relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24">
      <div className="container-premium relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Industries We Serve</span>

            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              Technology shaped around{" "}
              <span className="text-brand-gradient">every industry.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
              From healthcare and finance to logistics and education, we build digital products that fit the way your sector really works, not generic templates.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-brand">
                Discuss Your Industry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-outline-brand">
                Explore Services
              </Link>
            </div>

            <div className="mt-9 grid gap-3">
              {points.map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-pink)]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Icon cloud */}
          <div className="relative mx-auto grid w-full max-w-md grid-cols-4 gap-3">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-pink-soft)] opacity-60 blur-3xl" />
            {industries.slice(0, 12).map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.slug}
                  href={industry.href}
                  aria-label={industry.name}
                  title={industry.name}
                  className="premium-card relative flex aspect-square items-center justify-center text-[var(--brand-blue)] hover:text-[var(--brand-pink)]"
                >
                  <Icon className="h-6 w-6" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
