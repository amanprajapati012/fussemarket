"use client";

import ArticleCard from "@/app/src/components/resources/ArticleCard";
import type { Article } from "@/app/src/data/resources";

export default function ArticleGrid({
  items,
  basePath,
  emptyText,
}: {
  items: Article[];
  basePath: string;
  emptyText: string;
}) {
  return (
    <section className="bg-[var(--background)] py-16 md:py-20">
      <div className="container-premium">
        {items.length === 0 ? (
          <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-dark)] p-10 text-center text-sm text-[var(--text-secondary)]">
            {emptyText}
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <ArticleCard key={item.slug} article={item} href={`${basePath}/${item.slug}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
