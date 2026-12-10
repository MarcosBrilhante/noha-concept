import { VITRINE, img } from "@/data/vitrine";

// Vitrine: doze peças reais, com a foto que a própria loja usa (1200px, fundo branco).
export default function Vitrine() {
  return (
    <section aria-labelledby="vitrine-t" className="px-[5vw] py-[12vh]">
      <header className="mb-[6vh] flex flex-wrap items-end justify-between gap-6 border-b border-marfim/15 pb-6">
        <div>
          <h2 id="vitrine-t" className="font-serif font-light leading-none" style={{ fontSize: "clamp(40px, 6vw, 104px)" }}>
            Para cada ocasião
          </h2>
          <p className="mt-4 text-[14px] text-marfim/60">Tênis, slip ons, loafers, sandálias e óculos.</p>
        </div>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="rounded-full border border-marfim/40 px-6 py-3 text-[14px] transition-colors duration-200 hover:border-marfim hover:bg-marfim hover:text-cafe">
          Ver tudo na loja ↗
        </a>
      </header>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {VITRINE.map((p) => (
          <li key={p.id}>
            <a href={p.url} target="_blank" rel="noopener" className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ouro">
              <div className="overflow-hidden rounded-sm bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(p)} alt={`${p.nome}, ${p.detalhe.toLowerCase()}`} width={1200} height={1200} loading="lazy" className="aspect-square w-full object-contain transition-[scale] duration-500 ease-out group-hover:scale-[1.04]" />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-ouro">{p.tipo}</p>
              <div className="mt-1 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-[clamp(18px,1.6vw,24px)] font-light leading-tight">{p.nome}</h3>
                <p className="shrink-0 text-[13px] tabular-nums text-marfim/80">{p.preco}</p>
              </div>
              <p className="mt-1 text-[13px] text-marfim/55">{p.detalhe}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
