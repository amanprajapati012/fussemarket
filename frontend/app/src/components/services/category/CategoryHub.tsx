"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { navigation } from "@/app/src/components/Header/navigation";
import {
  serviceCategories,
  serviceDescriptions,
} from "@/app/src/data/serviceCategories";

export default function CategoryHub({ slug }: { slug: string }) {
  const category = serviceCategories.find((item) => item.slug === slug);
  const servicesMenu = navigation.find((item) => item.label === "Services");
  const group = servicesMenu?.groups?.find(
    (item) => item.title === category?.groupTitle,
  );

  if (!category || !group) return null;

  const otherCategories = serviceCategories.filter((item) => item.slug !== slug);

  return (
    <>
      {/* Hero */}
      <section className="hero-background dot-grid relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24">
        <div className="container-premium relative z-10">
          <div className="max-w-3xl">
            <span className="section-eyebrow">{category.eyebrow}</span>

            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              {category.headline}{" "}
              <span className="text-brand-gradient">{category.accent}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
              {category.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-brand">
                Get a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-outline-brand">
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services in this category */}
      <section className="bg-[var(--background)] py-20 md:py-24">
        <div className="container-premium">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">What We Offer</span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Services in this category
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {group.items.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="premium-card group flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-[var(--brand-pink)] group-hover:bg-[var(--surface-pink)] group-hover:text-[var(--brand-pink)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-[var(--text-secondary)]">
                  {serviceDescriptions[service.href] ?? ""}
                </p>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-pink)] transition-all duration-300 group-hover:gap-2.5">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other categories */}
      <section className="bg-[var(--surface-soft)] py-16 md:py-20">
        <div className="container-premium">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            Explore other service areas
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="premium-card group p-5"
              >
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.groupTitle}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-pink)]">
                  View services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}

            <Link href="/services/marketing/digital-marketing" className="premium-card group p-5">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Digital Marketing & Growth
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-pink)]">
                View services
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
