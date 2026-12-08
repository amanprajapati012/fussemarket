"use client";

import { GraduationCap, Layers, MessagesSquare, TrendingUp } from "lucide-react";

const reasons = [
  { icon: Layers, title: "Real, varied projects", text: "Work on products for different industries and learn something new every quarter." },
  { icon: GraduationCap, title: "Learn continuously", text: "Mentorship, knowledge sessions and room to explore modern technologies." },
  { icon: TrendingUp, title: "Clear growth", text: "Take on responsibility early with feedback and a visible path forward." },
  { icon: MessagesSquare, title: "Open culture", text: "Direct communication, respect for ideas and a team that helps each other." },
];

export default function WhyJoin() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Why Fusse Market</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Build a career where{" "}
            <span className="text-brand-gradient">your work matters.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} className="premium-card p-6 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[var(--text-primary)]">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{reason.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
