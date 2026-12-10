"use client";

import { useEntrance } from "./useEntrance";

// Eixo: papel claro, serifa alta (Instrument Serif). Três Kromos em cascata atravessando a frase.
const TRIO = [
  { src: "/img/kromo/offwhite.webp", alt: "Kromo em camurça prime offwhite", cls: "left-[50vw] top-[37vh] w-[32vw] z-0" },
  { src: "/img/kromo/marrom.webp", alt: "Kromo em camurça prime marrom", cls: "left-[30vw] top-[48vh] w-[36vw] z-10" },
  { src: "/img/kromo/cafe.webp", alt: "Kromo em couro café", cls: "left-[8vw] top-[59vh] w-[40vw] z-20" },
];

export default function Atelie() {
  const scope = useEntrance();
  const mask = "block overflow-hidden pt-[0.2em] -mt-[0.2em]";
  return (
    <div ref={scope} className="relative min-h-svh overflow-hidden bg-[#efe8dc] text-[#241a14]" style={{ fontFamily: "var(--f-inter-tight)" }}>
      <header className="relative z-30 flex items-baseline justify-between px-[4vw] pt-7 text-[13px]">
        <span className={mask}><span className="meta block text-[22px] tracking-[0.3em]" style={{ fontFamily: "var(--f-instrument)" }}>NOHA</span></span>
        <nav className="flex gap-8 opacity-70">
          {["Matéria", "Feitio", "Ateliê", "Coleção"].map((t) => (
            <span key={t} className={mask}><span className="meta block">{t}</span></span>
          ))}
        </nav>
      </header>

      <h1 className="relative mt-[4vh] px-[4vw] leading-[0.86] tracking-[-0.02em]" style={{ fontFamily: "var(--f-instrument)", fontSize: "clamp(64px, 13.5vw, 230px)" }}>
        <span className={mask}><span className="l block">Exclusividade</span></span>
        <span className={`${mask} text-right`}><span className="l block italic">a cada passo.</span></span>
      </h1>

      {TRIO.map((s) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.src} src={s.src} alt={s.alt} className={`shoe pointer-events-none absolute max-w-[1000px] drop-shadow-[0_30px_30px_rgba(36,26,20,0.16)] ${s.cls}`} />
      ))}

      <footer className="absolute inset-x-[4vw] bottom-8 z-30 flex items-end justify-between border-t border-[#a8875a]/60 pt-4 text-[13px]">
        <span className={mask}><span className="meta block max-w-[34ch]">Kromo. Couro café, camurça prime marrom e offwhite.</span></span>
        <span className={mask}><span className="meta block opacity-60">Role</span></span>
      </footer>
    </div>
  );
}
