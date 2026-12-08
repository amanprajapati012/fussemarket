"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  HeartHandshake,
  Palette,
  Users,
  UsersRound,
} from "lucide-react";

const links = [
  { icon: Building2, title: "About Us", href: "/about", text: "Our story, mission and the values behind our work." },
  { icon: UsersRound, title: "Management Team", href: "/company/team/leadership", text: "Meet the people who lead Fusse Market." },
  { icon: HeartHandshake, title: "Life at Fusse Market", href: "/company/life-at-fusse-market", text: "Culture, perks and what working here feels like." },
  { icon: Users, title: "Clients & Portfolio", href: "/clients", text: "Businesses we partner with and projects we have delivered." },
  { icon: Briefcase, title: "Careers", href: "/careers", text: "Open roles and how our hiring process works." },
  { icon: Palette, title: "Brand Desk", href: "/company/brand-desk", text: "Logos, colours and guidelines for press and partners." },
];

export default function CompanyLinks() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="premium-card group flex flex-col p-7">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-pink)] text-[var(--brand-pink)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-pink)] group-hover:text-[var(--surface)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[var(--text-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand-pink)]" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{item.text}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
