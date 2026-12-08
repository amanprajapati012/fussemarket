"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, CreditCard, Package, ShoppingCart, TrendingUp } from "lucide-react";

const content = {
  "eyebrow": "E-Commerce Solutions",
  "lead": "Turn every visit into revenue with",
  "accent": "commerce built to scale.",
  "description": "We design and build fast, conversion-focused online stores, marketplaces and B2B ordering platforms that stay reliable during peak traffic and make buying effortless on every device.",
  "image": "/sector/retail & e-commerce.jpg",
  "imageAlt": "E-Commerce technology solutions",
  "captionLabel": "Commerce Platform",
  "captionText": "Browse. Buy. Repeat.",
  "pill": "Store live & scaling"
};

const trustPoints = [
  "Custom storefronts & marketplaces",
  "Payment, shipping & ERP integrations",
  "Speed, SEO & conversion optimisation"
];

const floatingCards = [
  { icon: CreditCard, label: "Checkout", text: "Frictionless payments" },
  { icon: Package, label: "Fulfilment", text: "Orders in sync" },
  { icon: TrendingUp, label: "Growth", text: "Higher conversion" },
];

export default function Hero() {
  const MainIcon = ShoppingCart;

  return (
    <section className="hero-background relative overflow-hidden pt-24 md:pt-28 lg:pt-32">
      <div className="container-premium relative z-10">
        <div className="grid min-h-[calc(100vh-90px)] items-center gap-14 pb-16 md:pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:pb-24">
          {/* Content */}
          <div className="max-w-2xl">
            <span className="section-eyebrow">{content.eyebrow}</span>

            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              {content.lead}{" "}
              <span className="text-brand-gradient">{content.accent}</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
              {content.description}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn-brand">
                Get a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link href="/portfolio" className="btn-outline-brand">
                View Our Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust points */}
            <div className="mt-9 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-pink)]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-[700px] lg:translate-x-8">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-pink-soft)] opacity-60 blur-3xl" />

            <div className="relative">
              <div className="image-hover relative z-10 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-lg)] sm:p-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-xl)-8px)] bg-[var(--gradient-soft)]">
                  {/* Fallback shown until the real image is added to /public */}
                  <div className="absolute inset-0 flex items-center justify-center text-[var(--brand-pink-light)]">
                    <MainIcon className="h-24 w-24 opacity-60" strokeWidth={1.2} />
                  </div>

                  <img
                    src={encodeURI(content.image)}
                    alt={content.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Image bottom information */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-4 shadow-[var(--shadow-md)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                          {content.captionLabel}
                        </p>

                        <p className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                          {content.captionText}
                        </p>
                      </div>

                      <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-pink)] text-[var(--brand-pink)] sm:flex">
                        <MainIcon className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top right floating card */}
              <FloatingCard
                card={floatingCards[0]}
                tone="pink"
                className="absolute -right-3 top-10 z-20 hidden w-52 sm:block"
              />

              {/* Left floating card */}
              <FloatingCard
                card={floatingCards[1]}
                tone="blue"
                className="absolute -left-5 top-[42%] z-20 hidden w-52 md:block"
              />

              {/* Bottom right status */}
              <FloatingCard
                card={floatingCards[2]}
                tone="pink"
                className="absolute -bottom-5 right-5 z-20 sm:right-8"
              />

              {/* Small top status */}
              <div className="absolute -top-4 left-8 z-20 hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-[var(--shadow-sm)] sm:flex">
                <span className="h-2 w-2 rounded-full bg-[var(--brand-pink)]" />
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {content.pill}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingCard({
  card,
  tone,
  className,
}: {
  card: (typeof floatingCards)[number];
  tone: "pink" | "blue";
  className: string;
}) {
  const Icon = card.icon;

  return (
    <div
      className={`${className} rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)]`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            tone === "pink"
              ? "bg-[var(--surface-pink)] text-[var(--brand-pink)]"
              : "bg-[var(--surface-blue)] text-[var(--brand-blue)]"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div>
          <p className="text-xs font-semibold text-[var(--text-muted)]">{card.label}</p>
          <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">{card.text}</p>
        </div>
      </div>
    </div>
  );
}
