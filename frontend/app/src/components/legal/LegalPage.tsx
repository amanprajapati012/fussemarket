import Link from "next/link";

import PageHero from "@/app/src/components/ui/PageHero";
import type { LegalDocument } from "@/app/src/data/legal";

const related = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cancellation & Refund Policy", href: "/cancellation-and-refund-policy" },
];

export default function LegalPage({ doc, current }: { doc: LegalDocument; current: string }) {
  return (
    <>
      <PageHero eyebrow={doc.eyebrow} title={doc.title} description={doc.description} />

      <section className="bg-[var(--background)] py-16 md:py-20">
        <div className="container-premium grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              On this page
            </p>

            <ul className="mt-4 space-y-2 border-l border-[var(--border)] pl-4">
              {doc.sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`#section-${index + 1}`}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-pink)]"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Related
            </p>
            <ul className="mt-4 space-y-2">
              {related
                .filter((item) => item.href !== current)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-[var(--brand-blue)] transition-colors hover:text-[var(--brand-pink)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>

          {/* Content */}
          <article className="max-w-3xl">
            <p className="text-sm text-[var(--text-muted)]">Last updated: {doc.updated}</p>

            <div className="mt-8 space-y-10">
              {doc.sections.map((section, index) => (
                <section key={section.title} id={`section-${index + 1}`} className="scroll-mt-28">
                  <h2 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {index + 1}. {section.title}
                  </h2>

                  {section.paragraphs?.map((text) => (
                    <p key={text} className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">
                      {text}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-3 space-y-2">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[15px] leading-7 text-[var(--text-secondary)]"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-pink)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
