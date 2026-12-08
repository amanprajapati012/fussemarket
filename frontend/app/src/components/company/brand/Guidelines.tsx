"use client";

import { Check, X } from "lucide-react";

const dos = [
  "Keep clear space around the logo equal to its height",
  "Use the full-colour logo on white or very light backgrounds",
  "Use the provided files without modification",
  "Write the name as \"Fusse Market\" (two words, capital F and M)",
];

const donts = [
  "Do not stretch, rotate or recolour the logo",
  "Do not place the logo on busy images or low-contrast colours",
  "Do not add shadows, outlines or effects",
  "Do not imply endorsement without written permission",
];

export default function Guidelines() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Usage Guidelines</span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Using the brand correctly.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="premium-card p-7 hover:translate-y-0">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Do</h3>
            <ul className="mt-4 space-y-3">
              {dos.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-pink)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="premium-card p-7 hover:translate-y-0">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Don&apos;t</h3>
            <ul className="mt-4 space-y-3">
              {donts.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
