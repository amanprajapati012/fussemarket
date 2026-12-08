"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import ArticleCard from "@/app/src/components/resources/ArticleCard";
import { blogs } from "@/app/src/data/resources";

export default function BlogList() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(blogs.map((post) => post.category)))], []);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const visible = blogs.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const text = `${post.title} ${post.excerpt}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  });

  return (
    <section className="bg-[var(--background)] py-16 md:py-20">
      <div className="container-premium">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  category === item
                    ? "border-[var(--brand-pink)] bg-[var(--brand-pink)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="relative block w-full md:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-11 pr-4 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-dark)] p-10 text-center text-sm text-[var(--text-secondary)]">
            No articles match your search. Try a different keyword or category.
          </p>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <ArticleCard key={post.slug} article={post} href={`/blog/${post.slug}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
