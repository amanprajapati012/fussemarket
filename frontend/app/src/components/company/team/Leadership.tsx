import { Linkedin } from "lucide-react";

import { getTeamMembers } from "@/app/src/lib/api";
import { defaultTeam } from "@/app/src/data/team";

export default async function Leadership() {
  const team = (await getTeamMembers()) ?? defaultTeam;

  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Leadership</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            The people{" "}
            <span className="text-brand-gradient">steering the company.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base md:leading-8">
            Experienced leaders across technology, operations and delivery, focused on helping clients succeed.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((member) => (
            <article key={member._id} className="premium-card group overflow-hidden p-0">
              <div className="image-hover relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-blue)]">
                {member.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={member.photo} alt={member.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[var(--gradient-soft)] text-4xl font-bold text-[var(--brand-blue-light)]">
                    {member.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 bg-black/40 py-3 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
                  <Linkedin size={16} className="text-white" />
                </div>
              </div>

              <div className="p-5 text-center">
                <h3 className="text-base font-semibold text-[var(--text-primary)]">{member.name}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{member.designation}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
