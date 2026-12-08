"use client";

import { Handshake, Lightbulb, ShieldCheck, Target } from "lucide-react";

const values = [
  { icon: ShieldCheck, title: "Integrity First", text: "We work with transparency, honesty and ethical standards in every engagement." },
  { icon: Target, title: "Pursuit of Excellence", text: "We hold every solution, strategy and client conversation to a high standard." },
  { icon: Lightbulb, title: "Collective Wisdom", text: "Diverse perspectives and collaboration make our work stronger." },
  { icon: Handshake, title: "Client-First Success", text: "Your success is ours. We focus on delivering real, measurable value." },
];

export default function Values() {
  return (
    <section className="bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium">
        <div className="max-w-2xl">
          <span className="section-eyebrow">How We Lead</span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Values that guide every decision.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title} className="premium-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{value.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
