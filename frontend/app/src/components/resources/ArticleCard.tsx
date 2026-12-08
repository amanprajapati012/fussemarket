"use client";

import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { formatDate, type Article } from "@/app/src/data/resources";

export default function ArticleCard({ article, href }: { article: Article; href: string }) {
  return (
    <Link href={href} className="premium-card group flex flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--gradient-soft)]">
        <div className="absolute inset-0 flex items-center justify-center text-[var(--brand-pink-light)]">
          <FileText className="h-12 w-12 opacity-60" strokeWidth={1.3} />
        </div>

        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)] shadow-[var(--shadow-sm)]">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-[var(--text-muted)]">
          {formatDate(article.date)} · {article.readTime}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-pink)]">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">{article.excerpt}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-pink)] transition-all duration-300 group-hover:gap-2.5">
          Read more
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
