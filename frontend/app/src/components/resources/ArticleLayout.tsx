"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import ArticleCard from "@/app/src/components/resources/ArticleCard";
import {
  formatDate,
  type Article,
  type CaseStudy,
} from "@/app/src/data/resources";

type Props = {
  article: Article | CaseStudy;
  basePath: string;
  backLabel: string;
  related: Article[];
};

function isCaseStudy(article: Article | CaseStudy): article is CaseStudy {
  return "results" in article;
}

export default function ArticleLayout({ article, basePath, backLabel, related }: Props) {
  return (
    <>
      <section className="hero-background dot-grid relative overflow-hidden pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container-premium relative z-10">
          <Link
            href={basePath}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-blue)] transition-all duration-300 hover:gap-3 hover:text-[var(--brand-pink)]"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="section-eyebrow">{article.category}</span>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">{article.excerpt}</p>

            <p className="mt-6 text-sm text-[var(--text-muted)]">
              {article.author} · {formatDate(article.date)} · {article.readTime}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-14 md:py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[1fr_320px]">
          <article className="min-w-0 max-w-3xl">
            {article.image && (
              <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--gradient-soft)]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(event) => {
                    const frame = event.currentTarget.parentElement;
                    if (frame) frame.style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="space-y-5">
              {article.blocks.map((block, index) => {
                if (block.type === "h2") {
                  return (
                    <h2 key={index} className="pt-4 text-2xl font-semibold text-[var(--text-primary)]">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "ul") {
                  return (
                    <ul key={index} className="space-y-2.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3 text-base leading-7 text-[var(--text-secondary)]">
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-pink)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="text-base leading-8 text-[var(--text-secondary)]">
                    {block.text}
                  </p>
                );
              })}
            </div>

            {isCaseStudy(article) && (
              <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-soft)] p-7">
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">Key results</h2>
                <ul className="mt-4 space-y-3">
                  {article.results.map((result) => (
                    <li key={result} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-pink)]" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {isCaseStudy(article) && (
              <div className="premium-card p-6 hover:translate-y-0">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Industry</p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{article.industry}</p>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Services</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {article.services.map((service) => (
                    <span key={service} className="rounded-full bg-[var(--surface-blue)] px-3 py-1 text-xs font-medium text-[var(--brand-blue)]">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="dark-section rounded-[var(--radius-lg)] p-6">
              <h3 className="text-lg font-semibold text-white">Have a similar project?</h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Tell us what you want to build and we will suggest the right approach.
              </p>
              <Link href="/contact" className="btn-brand mt-5 w-full">
                Talk to our team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[var(--surface-soft)] py-16 md:py-20">
          <div className="container-premium">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">Keep reading</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} href={`${basePath}/${item.slug}`} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
