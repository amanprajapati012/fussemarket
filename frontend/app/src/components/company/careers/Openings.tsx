"use client";

import { useState } from "react";
import { Briefcase, ChevronDown, Clock, MapPin } from "lucide-react";

import { applyHref, openings } from "@/app/src/data/careers";

export default function Openings() {
  const [openSlug, setOpenSlug] = useState<string | null>(openings[0]?.slug ?? null);

  return (
    <section id="openings" className="scroll-mt-24 bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Open Positions</span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Find your next role.
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {openings.map((role) => {
            const isOpen = openSlug === role.slug;

            return (
              <article key={role.slug} className="premium-card overflow-hidden p-0 hover:translate-y-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`role-${role.slug}`}
                  onClick={() => setOpenSlug(isOpen ? null : role.slug)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">{role.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{role.department}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{role.location}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{role.type} · {role.experience}</span>
                    </div>
                  </div>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${isOpen ? "rotate-180 text-[var(--brand-pink)]" : ""}`} />
                </button>

                {isOpen && (
                  <div id={`role-${role.slug}`} className="border-t border-[var(--border)] p-6">
                    <p className="text-sm leading-6 text-[var(--text-secondary)]">{role.summary}</p>

                    <div className="mt-6 grid gap-8 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">Responsibilities</h4>
                        <ul className="mt-3 space-y-2">
                          {role.responsibilities.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-pink)]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">Requirements</h4>
                        <ul className="mt-3 space-y-2">
                          {role.requirements.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-blue)]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <a href={applyHref(role)} className="btn-brand mt-7 w-fit">
                      Apply for this role
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
