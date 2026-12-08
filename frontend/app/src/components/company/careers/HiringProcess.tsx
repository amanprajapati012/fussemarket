"use client";

import { ClipboardList, FileText, MessagesSquare, PartyPopper } from "lucide-react";

import { careersEmail } from "@/app/src/data/careers";

const steps = [
  { icon: FileText, title: "Apply", text: "Send your resume and a short note about what you are looking for." },
  { icon: ClipboardList, title: "Screening", text: "A quick call or task so we understand your skills and interests." },
  { icon: MessagesSquare, title: "Interviews", text: "Meet the team you would work with and discuss real problems." },
  { icon: PartyPopper, title: "Offer & onboarding", text: "A clear offer and a structured start to your first weeks." },
];

export default function HiringProcess() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Hiring Process</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Simple, transparent{" "}
            <span className="text-brand-gradient">and respectful.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="premium-card relative p-6 sm:p-7">
                <span className="absolute right-5 top-4 text-5xl font-bold leading-none text-[var(--surface-blue)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-6 text-lg font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="relative mt-2 text-sm leading-6 text-[var(--text-secondary)]">{step.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--gradient-soft)] p-8 text-center">
          <h3 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">Don&apos;t see a role that fits?</h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
            We are always happy to hear from talented people. Send your resume and tell us how you would like to contribute.
          </p>
          <a href={`mailto:${careersEmail}?subject=${encodeURIComponent("General application")}`} className="btn-brand mt-6">
            Send Your Resume
          </a>
        </div>
      </div>
    </section>
  );
}
