import { BENEFICIOS } from "@/data/beneficios";

export default function Fechamento() {
  return (
    <footer className="relative overflow-hidden bg-cafe px-[5vw] text-marfim pb-10 pt-[12svh]">
      <p className="font-serif text-titulo font-light leading-[0.95]">
        Exclusividade
        <br />
        <span className="italic text-ouro">a cada passo.</span>
      </p>
      <ul className="mt-[8svh] grid gap-x-6 gap-y-4 border-t border-marfim/15 pt-8 text-corpo text-marfim/75 md:grid-cols-4 md:[&>li:last-child]:col-span-2">
        {BENEFICIOS.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="mt-[12svh] flex flex-wrap items-center justify-between gap-4 text-nota text-marfim/70">
        <span>Concept, not affiliated with Noha</span>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="whitespace-nowrap transition-colors duration-200 hover:text-marfim">
          noha.store ↗
        </a>
      </div>
    </footer>
  );
}
