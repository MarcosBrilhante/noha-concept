import { VITRINE, img } from "@/data/vitrine";

// Vitrine: doze peças reais, com a foto que a própria loja usa (1200px, fundo branco).
export default function Vitrine() {
  return (
    <section aria-labelledby="vitrine-t" className="px-[5vw] py-[12svh]">
      <header className="mb-[6svh] flex flex-wrap items-end justify-between gap-6 border-b border-tinta/15 pb-6">
        <div>
          <h2 id="vitrine-t" className="font-serif text-titulo font-light leading-none">
            Para cada ocasião
          </h2>
          <p className="mt-4 text-corpo text-tinta/70">Tênis, slip ons, loafers, sandálias e óculos.</p>
        </div>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="shrink-0 whitespace-nowrap rounded-full border border-tinta/40 px-6 py-3 text-corpo transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-[0.97] hover:border-tinta hover:bg-tinta hover:text-fundo">
          Ver tudo na loja ↗
        </a>
      </header>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {VITRINE.map((p) => (
          <li key={p.id}>
            <a href={p.url} target="_blank" rel="noopener" className="group block">
              <div className="overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(p)} alt={`${p.nome}, ${p.detalhe.toLowerCase()}`} width={1200} height={1200} loading="lazy" decoding="async" className="aspect-square w-full object-contain transition-[scale] duration-500 ease-out group-hover:scale-[1.04]" />
              </div>
              <p className="mt-4 text-nota uppercase tracking-[0.16em] text-bronze">{p.tipo}</p>
              <div className="mt-1 flex flex-col gap-x-3 gap-y-1 lg:flex-row lg:items-baseline lg:justify-between">
                <h3 className="font-serif text-sub leading-tight">{p.nome}</h3>
                <p className="shrink-0 whitespace-nowrap text-nota tabular-nums text-tinta/80">{p.preco}</p>
              </div>
              <p className="mt-1 text-nota text-tinta/70">{p.detalhe}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
