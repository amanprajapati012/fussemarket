"use client";

import { AlertTriangle, ArrowDown, CheckCircle2 } from "lucide-react";

const items = [
  {
    "problem": "Cart abandonment",
    "answer": "Streamlined checkout",
    "description": "One-page and guest checkout, saved carts and multiple payment options remove the friction that makes shoppers leave."
  },
  {
    "problem": "Slow pages at peak traffic",
    "answer": "Performance-first architecture",
    "description": "Caching, CDN delivery and cloud auto-scaling keep your store fast during sales, launches and seasonal spikes."
  },
  {
    "problem": "Disconnected inventory & orders",
    "answer": "Unified commerce back-end",
    "description": "We connect catalogue, stock, orders, shipping and accounting so every channel shows the same real-time data."
  },
  {
    "problem": "Low discoverability",
    "answer": "SEO-ready, data-driven storefronts",
    "description": "Clean URLs, structured data, fast Core Web Vitals and analytics help the right customers find and trust your products."
  }
];

export default function ChallengeSolution() {
  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 md:py-24 lg:py-28">
      <div className="container-premium">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Challenges We Solve</span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            E-Commerce challenges,{" "}
            <span className="text-brand-gradient">answered with the right technology.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            Every e-commerce business has its own constraints. We start from the real problem, then build the system that removes it.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.problem}
              className="premium-card group relative overflow-hidden p-0"
            >
              <div className="flex items-center gap-4 border-b border-[var(--border)] bg-[var(--surface-soft)] p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-blue)] text-[var(--brand-blue)]">
                  <AlertTriangle className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[var(--text-muted)]">The challenge</p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[var(--text-primary)]">{item.problem}</h3>
                </div>

                <ArrowDown className="ml-auto h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--brand-pink)]" />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                  <CheckCircle2 className="h-4 w-4" />
                  Our approach
                </div>

                <h4 className="mt-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">{item.answer}</h4>

                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
