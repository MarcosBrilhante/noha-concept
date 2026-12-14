import { COLECAO } from "@/data/marca";

// Quatro linhas atuais, com as fotos de campanha no tamanho real (sem recorte de fundo, sem ampliar).
// Cada linha divide a mesma proporção: bordas e legendas caem nas mesmas linhas.
const PROPORCAO = ["aspect-[31/27]", "aspect-[31/27]", "aspect-[14/5]", "aspect-[14/5]"];

export default function Colecao() {
  return (
    <section aria-labelledby="colecao-t" className="px-[5vw] py-[12svh]">
      <header className="mb-[10svh] flex flex-wrap items-end justify-between gap-6 border-b border-tinta/15 pb-6">
        <h2 id="colecao-t" className="font-serif text-titulo font-light leading-none">
          Novidades
        </h2>
        <p className="font-serif text-sub italic text-tinta/70">Novas versões. Mesmo DNA.</p>
      </header>

      <ul className="grid gap-x-6 gap-y-[8svh] md:grid-cols-2">
        {COLECAO.map((p, i) => (
          <li key={p.nome}>
            <a href={p.url} target="_blank" rel="noopener" className="group block">
              <div className="overflow-hidden bg-tinta/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className={`${PROPORCAO[i]} w-full object-cover transition-[scale] duration-500 ease-out group-hover:scale-[1.03]`} />
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-sub leading-none">{p.nome}</h3>
                  <p className="mt-2 text-nota text-tinta/70">{p.linha}</p>
                </div>
                <p className="shrink-0 whitespace-nowrap text-corpo tabular-nums">
                  {p.preco} <span aria-hidden className="ml-1 inline-block text-bronze transition-[translate] duration-200 ease-out group-hover:translate-x-1">↗</span>
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
