import { getClients } from "@/app/src/lib/api";
import { defaultClients } from "@/app/src/data/clients";

export default async function ClientLogos() {
  const clients = (await getClients()) ?? defaultClients;

  return (
    <section className="bg-[var(--background)] py-20 md:py-24">
      <div className="container-premium">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Our Clients</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Partnering with businesses{" "}
            <span className="text-brand-gradient">across industries.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <div key={client._id} className="tech-card">
              {client.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={client.logo} alt={client.name} className="max-h-10 w-auto object-contain" />
              ) : (
                <span className="text-sm font-semibold text-[var(--text-secondary)]">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
