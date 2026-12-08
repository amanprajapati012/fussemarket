"use client";

import { BookOpen, CalendarDays, Coffee, GraduationCap, HeartPulse, PartyPopper, Trophy, Users } from "lucide-react";

const perks = [
  { icon: GraduationCap, title: "Learning & certifications", text: "Time and support to learn new technologies." },
  { icon: Users, title: "Mentorship", text: "Work closely with experienced seniors." },
  { icon: Trophy, title: "Recognition", text: "Celebrating great work and milestones." },
  { icon: CalendarDays, title: "Work-life balance", text: "Planned sprints and respect for time off." },
  { icon: PartyPopper, title: "Team events", text: "Festivals, outings and celebrations together." },
  { icon: Coffee, title: "Friendly workspace", text: "A comfortable, collaborative office." },
  { icon: BookOpen, title: "Knowledge sharing", text: "Regular internal sessions and demos." },
  { icon: HeartPulse, title: "Employee wellbeing", text: "A supportive environment that values people." },
];

export default function Perks() {
  return (
    <section className="bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow">Perks & Benefits</span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              What you get when you join us.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--text-secondary)]">
            Exact benefits depend on role and location. Ask the team during your interview.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="premium-card flex flex-col p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-blue)] text-[var(--brand-blue)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">{perk.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[var(--text-secondary)]">{perk.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
