"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function Logo() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Logo</span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Our logo, ready to use.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)] md:text-base">
            Use the logo as provided. Replace <code className="rounded bg-[var(--surface-blue)] px-1.5 py-0.5 text-xs">/public/logo.png</code> to update it here and across the site.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-white p-8">
            <Image src="/logo.png" alt="Fusse Market logo on a light background" width={160} height={160} className="h-28 w-auto object-contain" />
            <p className="mt-5 text-xs font-semibold text-[var(--text-muted)]">On light backgrounds</p>
          </div>

          <div className="dark-section flex min-h-[260px] flex-col items-center justify-center rounded-[var(--radius-lg)] p-8">
            <Image src="/logo.png" alt="Fusse Market logo on a dark background" width={160} height={160} className="h-28 w-auto object-contain" />
            <p className="mt-5 text-xs font-semibold text-white/60">On dark backgrounds</p>
          </div>
        </div>

        <a href="/logo.png" download="fusse-market-logo.png" className="btn-outline-brand mt-8 w-fit">
          <Download className="h-4 w-4" />
          Download logo (PNG)
        </a>
      </div>
    </section>
  );
}
