"use client";

import { useEntrance } from "./useEntrance";

// Eixo: escuro e quente, serifa macia e pesada (Fraunces SOFT), sapato sob luz, wordmark fantasma.
export default function Couro() {
  const scope = useEntrance();
  const mask = "block overflow-hidden pt-[0.2em] -mt-[0.2em]";
  return (
    <div ref={scope} className="relative flex min-h-svh flex-col items-center overflow-hidden bg-[#1b120e] text-[#ece3d4]" style={{ fontFamily: "var(--f-manrope)" }}>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[48%] h-[70vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(196,154,108,0.22),transparent)]" />
      <header className="relative z-10 flex w-full items-center justify-between px-[4vw] pt-7 text-[12px] uppercase tracking-[0.18em]">
        <span className={mask}><span className="meta block">Matéria · Feitio</span></span>
        <span className={mask}><span className="meta block text-[15px] tracking-[0.4em]">NOHA</span></span>
        <span className={mask}><span className="meta block">Ateliê · Coleção</span></span>
      </header>

      <p aria-hidden className="pointer-events-none absolute top-[14vh] select-none font-[300] leading-none text-[#ece3d4]/[0.05]" style={{ fontFamily: "var(--f-fraunces)", fontSize: "34vw", fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}>
        NOHA
      </p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/kromo/marrom.webp" alt="Kromo em camurça prime marrom, perfil lateral" className="shoe relative z-10 mt-[14vh] w-[64vw] max-w-[1150px] drop-shadow-[0_50px_50px_rgba(0,0,0,0.5)]" />

      <h1 className="relative z-10 mt-[2vh] text-center font-[300] leading-[0.95]" style={{ fontFamily: "var(--f-fraunces)", fontSize: "clamp(44px, 6.4vw, 112px)", fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}>
        <span className={mask}><span className="l block">Exclusividade</span></span>
        <span className={mask}><span className="l block italic text-[#c49a6c]">a cada passo.</span></span>
      </h1>
      <p className="relative z-10 mt-6 text-[13px] text-[#ece3d4]/60">
        <span className={mask}><span className="meta block">Kromo em camurça prime. Solado em TR emborrachado.</span></span>
      </p>
    </div>
  );
}
