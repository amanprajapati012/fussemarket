"use client";

import { Mail } from "lucide-react";

import CopyButton from "@/app/src/components/ui/CopyButton";
import { site } from "@/app/src/data/site";

const boilerplate = `${site.name} is a technology and digital solutions company that helps businesses grow through software development, cloud and infrastructure services, digital marketing and managed support. With offices in Lucknow, Mohali and Greater Noida, the team partners with clients across industries to build secure, scalable and user-friendly digital products.`;

export default function Boilerplate() {
  return (
    <section className="bg-[var(--surface-soft)] py-20 md:py-24">
      <div className="container-premium grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="premium-card p-7 hover:translate-y-0 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="section-eyebrow">Company Boilerplate</span>
              <h2 className="mt-4 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">About {site.name}</h2>
            </div>
            <CopyButton value={boilerplate} label="Copy text" />
          </div>
          <p className="mt-5 text-[15px] leading-7 text-[var(--text-secondary)]">{boilerplate}</p>
        </div>

        <div className="premium-card flex flex-col p-7 hover:translate-y-0 sm:p-9">
          <span className="section-eyebrow">Media Contact</span>
          <h2 className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">Press & partnerships</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
            For interviews, brand permissions or co-marketing, reach out to our team.
          </p>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Media enquiry")}`} className="btn-brand mt-6 w-fit">
            <Mail className="h-4 w-4" />
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
