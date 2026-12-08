"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Megaphone, PlayCircle } from "lucide-react";

import ArticleCard from "@/app/src/components/resources/ArticleCard";
import { blogs } from "@/app/src/data/resources";

const sections = [
  { icon: BookOpen, title: "Blog", href: "/blog", text: "Insights on engineering, cloud, marketing and quality." },
  { icon: FileText, title: "Case Studies", href: "/case-study", text: "Real examples of how we solve business problems." },
  { icon: PlayCircle, title: "Web Stories", href: "/web-stories", text: "Quick, visual stories you can read in a minute." },
  { icon: Megaphone, title: "Press Release", href: "/press-release", text: "Company news and announcements." },
];

export default function ResourceHub() {
  return (
    <>
      <section className="bg-[var(--background)] py-16 md:py-20">
        <div className="container-premium grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="premium-card group flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[var(--text-muted)] transition-all duration-300 group-hover:text-[var(--brand-pink)]" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{item.text}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--surface-soft)] py-16 md:py-20">
        <div className="container-premium">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">Latest from the blog</h2>
            <Link href="/blog" className="text-sm font-semibold text-[var(--brand-blue)] hover:text-[var(--brand-pink)]">
              View all
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(0, 3).map((post) => (
              <ArticleCard key={post.slug} article={post} href={`/blog/${post.slug}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
