"use client";

import { useEntrance } from "./useEntrance";

// Eixo: ficha técnica. Pedra clara, serifa de leitura (Newsreader) + mono em metadados, linhas de cota no sapato.
export default function Catalogo() {
  const scope = useEntrance();
  const mask = "block overflow-hidden pt-[0.2em] -mt-[0.2em]";
  const mono = { fontFamily: "var(--f-plex-mono)" };
  return (
    <div ref={scope} className="relative grid min-h-svh grid-cols-12 grid-rows-[auto_1fr] overflow-hidden bg-[#f3f1ed] px-[3vw] text-[#121110]">
      <header className="col-span-12 flex justify-between border-b border-[#121110]/15 py-5 text-[11px] uppercase tracking-[0.12em]" style={mono}>
        <span className={mask}><span className="meta block">NOHA — Recife, PE</span></span>
        <span className={mask}><span className="meta block">01 Abertura / 07</span></span>
        <span className={mask}><span className="meta block">Matéria Feitio Ateliê Coleção</span></span>
      </header>

      <div className="col-span-12 flex flex-col justify-between pb-10 pt-[8vh] md:col-span-4">
        <h1 className="leading-[1.02] tracking-[-0.01em]" style={{ fontFamily: "var(--f-newsreader)", fontSize: "clamp(40px, 5.2vw, 92px)" }}>
          <span className={mask}><span className="l block">Exclusividade</span></span>
          <span className={mask}><span className="l block italic">a cada passo.</span></span>
        </h1>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.08em]" style={mono}>
          {[["Modelo", "Kromo 003721"], ["Material", "Couro prime café"], ["Solado", "TR emborrachado"], ["Fecho", "Elástico"], ["Preço", "R$ 699,90"]].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className={mask}><span className="meta block opacity-50">{k}</span></dt>
              <dd className={mask}><span className="meta block">{v}</span></dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="relative col-span-12 flex flex-col justify-center md:col-span-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/kromo/cafe.webp" alt="Kromo em couro café, perfil lateral" className="shoe w-full" />
        <div aria-hidden className="meta mx-[7%] mt-3 flex items-center gap-2 text-[10px]" style={mono}>
          <span className="h-px flex-1 bg-[#121110]/40" /> 
          <span className="opacity-60">perfil lateral</span>
          <span className="h-px flex-1 bg-[#121110]/40" />
        </div>
      </figure>
    </div>
  );
}
