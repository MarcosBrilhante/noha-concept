import { LOJAS } from "@/data/vitrine";

const POR_UF = Object.entries(Object.groupBy(LOJAS, (l) => l.uf)) as [string, typeof LOJAS][];

// Onde encontrar: as 20 lojas, agrupadas por estado (texto da página "Onde encontrar" da Noha).
export default function Lojas() {
  return (
    <section aria-labelledby="lojas-t" className="grid gap-12 px-[5vw] py-[12vh] md:grid-cols-12">
      <div className="md:col-span-5">
        <h2 id="lojas-t" className="font-serif font-light leading-none" style={{ fontSize: "clamp(40px, 5vw, 88px)" }}>
          Onde encontrar
        </h2>
        <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-marfim/75">
          Cada loja foi pensada para que você toque a qualidade dos produtos, sinta o conforto dos calçados e receba um atendimento personalizado para encontrar o par certo.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/tempo/2020.webp" alt="Interior de uma loja Noha" width={616} height={346} loading="lazy" className="mt-10 w-full max-w-[616px] rounded-sm" />
        <a href="https://www.noha.store/onde-encontrar" target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-marfim/80 transition-colors duration-200 hover:text-marfim">
          Endereços e telefones <span aria-hidden className="text-ouro">↗</span>
        </a>
      </div>

      <div className="gap-10 md:col-span-6 md:col-start-7 md:columns-2">
        {POR_UF.map(([uf, lojas]) => (
          <div key={uf} className="mb-8 break-inside-avoid border-t border-marfim/15 pt-4">
            <p className="font-serif text-[28px] font-light leading-none text-ouro">{uf}</p>
            <ul className="mt-3 space-y-2 text-[14px]">
              {lojas.map((l) => (
                <li key={l.nome}>
                  {l.nome} <span className="text-marfim/50">· {l.cidade}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
