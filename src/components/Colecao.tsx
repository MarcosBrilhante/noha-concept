import { COLECAO } from "@/data/marca";

// Quatro linhas atuais, com as fotos de campanha no tamanho real (sem recorte de fundo, sem ampliar).
const SPAN = ["md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

export default function Colecao() {
  return (
    <section aria-labelledby="colecao-t" className="px-[5vw] py-[12vh]">
      <header className="mb-[10vh] flex flex-wrap items-end justify-between gap-6 border-b border-tinta/15 pb-6">
        <h2 id="colecao-t" className="font-serif font-light leading-none" style={{ fontSize: "clamp(40px, 6vw, 104px)" }}>
          Novidades
        </h2>
        <p className="font-serif text-[clamp(18px,1.6vw,24px)] font-light italic text-tinta/70">Novas versões. Mesmo DNA.</p>
      </header>

      <ul className="grid gap-x-[4vw] gap-y-[10vh] md:grid-cols-12 md:items-end">
        {COLECAO.map((p, i) => (
          <li key={p.nome} className={SPAN[i]}>
            <a href={p.url} target="_blank" rel="noopener" className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze">
              <div className="overflow-hidden rounded-sm bg-tinta/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="w-full transition-[scale] duration-500 ease-out group-hover:scale-[1.03]" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-[clamp(26px,2.6vw,42px)] font-light leading-none">{p.nome}</h3>
                  <p className="mt-2 text-[13px] text-tinta/60">{p.linha}</p>
                </div>
                <p className="shrink-0 text-[14px] tabular-nums">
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
