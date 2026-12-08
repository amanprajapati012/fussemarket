"use client";

import CopyButton from "@/app/src/components/ui/CopyButton";

// Keep these in sync with the CSS variables in app/globals.css
const colors = [
  { name: "Brand Pink", hex: "#c46d8d", note: "Primary accent and buttons" },
  { name: "Pink Light", hex: "#e7a8bd", note: "Highlights on dark backgrounds" },
  { name: "Brand Blue", hex: "#4e617c", note: "Secondary accent" },
  { name: "Deep Blue", hex: "#26364c", note: "Dark sections and footer" },
  { name: "Ink", hex: "#172033", note: "Headings and body text" },
  { name: "Surface", hex: "#f7f8fb", note: "Soft section backgrounds" },
];

export default function Colors() {
  return (
    <section className="bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Colour Palette</span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Pink and deep blue.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <article key={color.hex} className="premium-card overflow-hidden p-0">
              <div className="h-28 border-b border-[var(--border)]" style={{ background: color.hex }} />
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">{color.name}</h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{color.note}</p>
                  <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">{color.hex}</p>
                </div>
                <CopyButton value={color.hex} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 h-3 overflow-hidden rounded-full" style={{ background: "var(--gradient-brand)" }} aria-label="Brand gradient" />
        <p className="mt-2 text-xs text-[var(--text-muted)]">Brand gradient: pink to deep blue at 135°.</p>
      </div>
    </section>
  );
}
