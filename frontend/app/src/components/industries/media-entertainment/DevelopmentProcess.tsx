"use client";

import { ArrowRight, CheckCircle2, Code2, PenTool, Rocket, Search, ShieldCheck, Workflow } from "lucide-react";

const processSteps = [
  { number: "01", icon: Search, title: "Discovery & Research", description: "We learn your goals, users and constraints, and review the systems and data your media & entertainment business already depends on." },
  { number: "02", icon: Workflow, title: "Solution Design", description: "We define scope, architecture and a delivery roadmap, so everyone agrees on what gets built and when." },
  { number: "03", icon: PenTool, title: "UX & Prototyping", description: "Interactive prototypes let you test the experience with real users before development begins." },
  { number: "04", icon: Code2, title: "Build & Integrate", description: "Agile sprints deliver working software in stages, connected to your existing tools and data." },
  { number: "05", icon: ShieldCheck, title: "Test & Secure", description: "Functional, performance and security testing make sure the platform is ready for real-world use." },
  { number: "06", icon: Rocket, title: "Launch & Support", description: "We deploy, monitor and keep improving the platform based on feedback and usage." },
];

const phases = ["Discover", "Design", "Build", "Test", "Launch", "Support"];

export default function DevelopmentProcess() {
  return (
    <section className="relative overflow-hidden bg-[var(--surface-soft)] py-20 md:py-24 lg:py-28">
      <div className="container-premium">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Development Process</span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            A clear path from{" "}
            <span className="text-brand-gradient">idea to launch.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            Our media & entertainment projects follow a structured, transparent process so you know what is happening at every stage.
          </p>
        </div>

        {/* Process Phases */}
        <div className="mt-10 flex justify-center">
          <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-2">
            {phases.map((phase, index) => (
              <div key={phase} className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]">
                  {phase}
                </span>

                {index < phases.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Process Cards */}
        <div className="relative mt-14">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-pink-soft)] opacity-40 blur-3xl" />

          <div className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-7 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="premium-card group relative w-[320px] shrink-0 snap-start overflow-hidden p-6 sm:w-[350px] sm:p-7 md:w-[380px]"
                >
                  <div className="absolute right-5 top-4 text-5xl font-bold leading-none text-[var(--surface-blue)] transition-colors duration-300 group-hover:text-[var(--brand-pink-soft)]">
                    {step.number}
                  </div>

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-pink)]">
                    Step {step.number}
                  </p>

                  <h3 className="relative mt-2 text-xl font-semibold leading-snug text-[var(--text-primary)]">
                    {step.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex items-start gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-sm)] sm:p-9">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)]">
            <CheckCircle2 className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              Predictable delivery, visible progress.
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
              Regular demos and clear milestones keep your team involved and the project on track.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
