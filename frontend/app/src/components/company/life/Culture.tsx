"use client";

import { Compass, HeartHandshake, Lightbulb, Rocket } from "lucide-react";

const pillars = [
  { icon: Lightbulb, title: "Curiosity", text: "We ask why, try new tools and share what we learn with the team." },
  { icon: HeartHandshake, title: "Respect", text: "Every voice counts, from interns to leadership. Good ideas can come from anywhere." },
  { icon: Rocket, title: "Ownership", text: "People are trusted to own outcomes, not just tasks, and supported while they do." },
  { icon: Compass, title: "Growth", text: "Learning time, mentoring and real responsibility help careers move forward." },
];

export default function Culture() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Our Culture</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            A workplace built on{" "}
            <span className="text-brand-gradient">trust and curiosity.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            We are engineers, designers, marketers and strategists who enjoy solving problems together.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="premium-card p-6 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[var(--text-primary)]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{pillar.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
