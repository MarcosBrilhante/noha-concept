"use client";

import { useEntrance } from "./useEntrance";

// Eixo: papel claro, serifa alta e delicada (Instrument Serif), sapato cortando a frase.
export default function Atelie() {
  const scope = useEntrance();
  const mask = "block overflow-hidden pt-[0.2em] -mt-[0.2em]";
  return (
    <div ref={scope} className="relative min-h-svh overflow-hidden bg-[#efe8dc] text-[#241a14]" style={{ fontFamily: "var(--f-inter-tight)" }}>
      <header className="flex items-baseline justify-between px-[4vw] pt-7 text-[13px]">
        <span className={mask}><span className="meta block text-[22px] tracking-[0.3em]" style={{ fontFamily: "var(--f-instrument)" }}>NOHA</span></span>
        <nav className="flex gap-8 opacity-70">
          {["Matéria", "Feitio", "Ateliê", "Coleção"].map((t) => (
            <span key={t} className={mask}><span className="meta block">{t}</span></span>
          ))}
        </nav>
      </header>

      <h1 className="relative mt-[6vh] px-[4vw] leading-[0.86] tracking-[-0.02em]" style={{ fontFamily: "var(--f-instrument)", fontSize: "clamp(64px, 13.5vw, 230px)" }}>
        <span className={mask}><span className="l block">Exclusividade</span></span>
        <span className={`${mask} text-right`}><span className="l block italic">a cada passo.</span></span>
      </h1>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/kromo/cafe.webp" alt="Kromo em couro café, perfil lateral" className="shoe pointer-events-none absolute left-[12vw] top-[26vh] w-[58vw] max-w-[1100px] drop-shadow-[0_40px_40px_rgba(36,26,20,0.18)]" />

      <footer className="absolute inset-x-[4vw] bottom-8 flex items-end justify-between border-t border-[#a8875a]/60 pt-4 text-[13px]">
        <span className={mask}><span className="meta block max-w-[28ch]">Kromo. Couro, solado em TR emborrachado, elástico no lugar do cadarço.</span></span>
        <span className={mask}><span className="meta block opacity-60">Role</span></span>
      </footer>
    </div>
  );
}
