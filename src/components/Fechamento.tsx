import { BENEFICIOS } from "@/data/beneficios";

export default function Fechamento() {
  return (
    <footer className="relative overflow-hidden bg-cafe px-[5vw] text-marfim pb-10 pt-[12vh]">
      <p className="font-serif font-light leading-[0.95]" style={{ fontSize: "clamp(44px, 6.4vw, 112px)" }}>
        Exclusividade
        <br />
        <span className="italic text-ouro">a cada passo.</span>
      </p>
      <ul className="mt-[8vh] grid gap-6 border-t border-marfim/15 pt-8 text-[14px] text-marfim/75 sm:grid-cols-3">
        {BENEFICIOS.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p aria-hidden className="pointer-events-none mt-[10vh] select-none text-center font-serif font-light leading-[0.8] text-marfim/[0.06]" style={{ fontSize: "30vw" }}>
        NOHA
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-marfim/50">
        <span>Concept, not affiliated with Noha</span>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="transition-colors duration-200 hover:text-marfim">
          noha.store ↗
        </a>
      </div>
    </footer>
  );
}
