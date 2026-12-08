"use client";

import { ArrowRight, CheckCircle2, Gauge, Landmark, Layers3, LifeBuoy, Plug, ShieldCheck, Users } from "lucide-react";

const reasons = [
  { number: "01", icon: Layers3, title: "Domain-Aware Engineering", description: "We learn how banking & finance businesses actually work before we design a single screen, so the product fits real workflows." },
  { number: "02", icon: ShieldCheck, title: "Security by Design", description: "Access control, encryption and secure development practices are part of the architecture from day one." },
  { number: "03", icon: Gauge, title: "Built to Scale", description: "Cloud-ready architecture that keeps performance steady as users, data and transactions grow." },
  { number: "04", icon: Plug, title: "Seamless Integrations", description: "We connect your new platform with the ERP, CRM, payment and third-party tools you already rely on." },
  { number: "05", icon: Users, title: "Transparent Delivery", description: "Regular demos, clear communication and visible progress so you always know where the project stands." },
  { number: "06", icon: LifeBuoy, title: "Long-Term Support", description: "Monitoring, maintenance and enhancements after launch, so your platform keeps improving." },
];

const focusTags = [
  "PCI DSS-aware",
  "Encryption & MFA",
  "API-first design",
  "Audit logging"
];

const nodeIcons = [ShieldCheck, Plug, Gauge, Layers3];

export default function WhyChooseFusseMarket() {
  const MainIcon = Landmark;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 md:py-24 lg:py-28">
      <div className="container-premium">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Why Choose Fusse Market</span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            A technology partner that{" "}
            <span className="text-brand-gradient">understands banking & finance.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            We combine industry understanding, solid engineering and clear communication to deliver software your team and customers can rely on.
          </p>
        </div>

        {/* Featured Foundation */}
        <div className="mt-14 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-soft)] shadow-[var(--shadow-md)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-9 md:p-12">
              <span className="section-eyebrow">Banking & Finance Foundation</span>

              <h3 className="mt-5 max-w-xl text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
                Security you can explain to auditors
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                We document architecture, access and data flows so security reviews become straightforward conversations.
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {focusTags.map((tag) => (
                  <div
                    key={tag}
                    className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--brand-pink)]" />
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div className="relative min-h-[390px] overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:border-l lg:border-t-0">
              <div className="dot-grid absolute inset-0 opacity-40" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-pink-soft)] blur-3xl" />

              <div className="relative flex h-full min-h-[350px] items-center justify-center">
                <div className="absolute left-1/2 top-[22%] h-[56%] w-px -translate-x-1/2 bg-[var(--border-dark)]" />
                <div className="absolute left-[22%] top-1/2 h-px w-[56%] -translate-y-1/2 bg-[var(--border-dark)]" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-[var(--brand-pink)] bg-[var(--surface)] shadow-[var(--shadow-brand)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                    <MainIcon className="h-5 w-5" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-[var(--text-primary)]">Banking & Finance</span>
                </div>

                <div className="absolute left-1/2 top-2 -translate-x-1/2">
                  <Node icon={nodeIcons[0]} label={focusTags[0]} />
                </div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <Node icon={nodeIcons[1]} label={focusTags[1]} />
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
                  <Node icon={nodeIcons[2]} label={focusTags[2]} />
                </div>
                <div className="absolute left-2 top-1/2 -translate-y-1/2">
                  <Node icon={nodeIcons[3]} label={focusTags[3]} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reasons */}
        <div className="mt-16">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="section-eyebrow">Our Approach</span>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                What you can expect when we work together.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-[var(--text-secondary)]">
              Good software is a result of good process: clear goals, honest communication and engineering that lasts.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article
                  key={reason.number}
                  className="premium-card group relative overflow-hidden p-6 sm:p-7"
                >
                  <span className="absolute right-5 top-5 text-4xl font-semibold text-[var(--surface-blue)] transition-colors duration-300 group-hover:text-[var(--brand-pink-soft)]">
                    {reason.number}
                  </span>

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h4 className="relative mt-6 pr-10 text-lg font-semibold text-[var(--text-primary)]">
                    {reason.title}
                  </h4>

                  <p className="relative mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {reason.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-14 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--gradient-soft)] p-7 sm:p-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                <Layers3 className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                  Built To Evolve
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  Launch confidently. Improve continuously.
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                  Your platform should grow with your business, not become another thing to work around.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--brand-blue)]">
              <span>Designed for the long term</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({
  icon: Icon,
  label,
}: {
  icon: typeof ShieldCheck;
  label: string;
}) {
  return (
    <div className="flex w-28 flex-col items-center gap-2 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--brand-blue)] shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-xs font-semibold leading-tight text-[var(--text-secondary)]">{label}</span>
    </div>
  );
}
