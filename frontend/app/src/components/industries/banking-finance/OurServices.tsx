"use client";

import { ArrowUpRight, Banknote, ClipboardCheck, Landmark, Layers3, PiggyBank, Plug, Wallet } from "lucide-react";

const services = [
  { number: "01", icon: Landmark, title: "Digital Banking Apps", description: "Customer web and mobile banking with accounts, transfers, cards and notifications." },
  { number: "02", icon: Wallet, title: "Payment Solutions", description: "Gateway, UPI, wallet and cross-border payment integrations with reconciliation tools." },
  { number: "03", icon: Banknote, title: "Lending Platforms", description: "Loan origination, scoring integrations, repayment tracking and collections workflows." },
  { number: "04", icon: PiggyBank, title: "Wealth & Investment Tech", description: "Portfolio dashboards, onboarding and advisory tools for investment businesses." },
  { number: "05", icon: ClipboardCheck, title: "KYC & Compliance Tools", description: "Verification workflows, reporting and audit trails that reduce manual compliance effort." },
  { number: "06", icon: Plug, title: "Core System Integration", description: "Secure integrations with core banking, CRM, credit bureaus and third-party financial APIs." },
];

const tags = [
  "PCI DSS-aware",
  "Encryption & MFA",
  "API-first design",
  "Audit logging"
];

export default function OurServices() {
  return (
    <section className="relative overflow-hidden bg-[var(--surface-soft)] py-20 md:py-24 lg:py-28">
      <div className="container-premium">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Our Services</span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Banking & Finance services{" "}
            <span className="text-brand-gradient">built around your goals.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            We document architecture, access and data flows so security reviews become straightforward conversations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="premium-card group relative overflow-hidden p-6 sm:p-7"
              >
                <span className="pointer-events-none absolute -right-1 -top-4 text-[72px] font-bold leading-none text-[var(--surface-blue)] transition-all duration-500 group-hover:text-[var(--brand-pink-soft)]">
                  {service.number}
                </span>

                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-[var(--brand-pink)] group-hover:bg-[var(--surface-pink)] group-hover:text-[var(--brand-pink)]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>

                <div className="relative">
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                    Banking & Finance {service.number}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-2">
                  <span className="h-px w-8 bg-[var(--border-dark)] transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--brand-pink)]" />
                  <span className="text-xs font-semibold text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--brand-pink)]">
                    Explore capability
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Feature */}
        <div className="mt-14 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-md)]">
          <div className="relative p-7 sm:p-9 md:p-10">
            <div className="dot-grid absolute inset-0 opacity-30" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                  <Layers3 className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                    End-to-End Delivery
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    Security you can explain to auditors
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                    We document architecture, access and data flows so security reviews become straightforward conversations.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
