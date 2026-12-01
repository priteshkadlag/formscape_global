import Image from "next/image";
import { affiliations, type Client, clientGroups, clients } from "@/content/company";

function ClientTile({ client }: { client: Client }) {
  return (
    <li className="flex h-28 items-center justify-center bg-cream p-6 text-center outline outline-slate/15 md:h-32">
      {client.logo ? (
        <LogoImage client={client} className="max-h-16" />
      ) : (
        <span className="text-base font-bold leading-tight tracking-tight text-slate/80">{client.name}</span>
      )}
    </li>
  );
}

function LogoImage({ client, className = "" }: { client: Client; className?: string }) {
  return (
    <Image
      src={client.logo!}
      alt={client.name}
      title={client.name}
      width={200}
      height={80}
      unoptimized={client.logo!.endsWith(".svg")}
      className={`w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-300 hover:grayscale-0 ${
        client.light ? "brightness-0" : ""
      } ${className}`}
    />
  );
}

/** One endlessly scrolling row. The list is rendered twice for a seamless loop. */
function MarqueeRow({ items, reverse = false }: { items: Client[]; reverse?: boolean }) {
  const tile = "flex h-24 w-40 shrink-0 items-center justify-center px-5 md:h-28 md:w-52 md:px-7";
  return (
    <div className="logo-track fade-x overflow-hidden">
      <ul
        className="logo-marquee flex w-max"
        data-reverse={reverse || undefined}
        style={{ "--marquee-duration": `${items.length * 4}s` } as React.CSSProperties}
      >
        {items.map((c) => (
          <li key={c.name} className={tile}>
            <LogoImage client={c} className="max-h-14 md:max-h-16" />
          </li>
        ))}
        {items.map((c) => (
          <li key={`${c.name}-clone`} data-clone aria-hidden="true" className={tile}>
            <LogoImage client={c} className="max-h-14 md:max-h-16" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Client wall. `grouped` splits it into the client's own categories (used on
 * About); otherwise two scrolling rows of logos (used on Home).
 */
export function ClientLogos({ title = "Clients and collaborators", grouped = false }: { title?: string; grouped?: boolean }) {
  const grid = "grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5";

  if (!grouped) {
    const withLogo = clients.filter((c) => c.logo);
    const rows = [withLogo.filter((_, i) => i % 2 === 0), withLogo.filter((_, i) => i % 2 === 1)];
    return (
      <section id="clients" className="scroll-mt-16 overflow-hidden bg-cream py-20 text-slate md:py-28">
        <div className="mx-auto mb-10 flex max-w-[1600px] flex-wrap items-end justify-between gap-4 px-5 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate/60">{title}</p>
          <p className="text-sm text-slate/60">
            {clients.length}+ developers, industries, hotels and architects
          </p>
        </div>
        <div className="space-y-4 border-y border-slate/15 py-6 md:py-8">
          <MarqueeRow items={rows[0]} />
          <MarqueeRow items={rows[1]} reverse />
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream text-slate">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">{title}</p>
        <div className="space-y-14">
          {clientGroups.map((group) => (
            <div key={group}>
              <h3 className="mb-5 text-2xl font-bold tracking-tight">{group}</h3>
              <ul className={grid}>
                {clients
                  .filter((c) => c.group === group)
                  .map((c) => (
                    <ClientTile key={c.name} client={c} />
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Affiliations() {
  return (
    <div>
      <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] opacity-60">Affiliations</p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {affiliations.map((a) => (
          <li key={a.name} className="flex flex-col items-start gap-4 bg-white p-6">
            <Image src={a.logo} alt="" width={240} height={80} className="h-14 w-auto object-contain" />
            <span className="text-sm font-semibold leading-snug text-slate">{a.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
