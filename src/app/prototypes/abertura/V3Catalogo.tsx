"use client";

import { useEntrance } from "./useEntrance";

// Eixo: ficha técnica (Newsreader + mono). Três Kromos empilhados como lâminas de catálogo, cada um com sua linha.
const TRIO = [
  { src: "/img/kromo/cafe.webp", alt: "Kromo em couro café", ref: "003721", mat: "Couro prime café" },
  { src: "/img/kromo/marrom.webp", alt: "Kromo em camurça prime marrom", ref: "003641", mat: "Camurça prime marrom" },
  { src: "/img/kromo/offwhite.webp", alt: "Kromo em camurça prime offwhite", ref: "003490", mat: "Camurça prime offwhite" },
];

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
        <h1 className="leading-[1.02] tracking-[-0.01em]" style={{ fontFamily: "var(--f-newsreader)", fontSize: "clamp(36px, 4.2vw, 76px)" }}>
          <span className={mask}><span className="l block">Exclusividade</span></span>
          <span className={mask}><span className="l block italic">a cada passo.</span></span>
        </h1>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.08em]" style={mono}>
          {[["Modelo", "Kromo"], ["Solado", "TR emborrachado"], ["Fecho", "Elástico"], ["Preço", "R$ 699,90"]].map(([k, v]) => (
            <div key={k} className="contents">
              <dt className={mask}><span className="meta block opacity-50">{k}</span></dt>
              <dd className={mask}><span className="meta block">{v}</span></dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="col-span-12 flex flex-col justify-center divide-y divide-[#121110]/15 md:col-span-8">
        {TRIO.map((s, i) => (
          <li key={s.src} className="grid grid-cols-[1fr_auto] items-center gap-6 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} className="shoe max-h-[22vh] w-auto max-w-full justify-self-center" />
            <p className="text-right text-[11px] uppercase leading-relaxed tracking-[0.08em]" style={mono}>
              <span className={mask}><span className="meta block opacity-50">0{i + 1} — {s.ref}</span></span>
              <span className={mask}><span className="meta block">{s.mat}</span></span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
