"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { lenisRef } from "./SmoothScroll";

// Abertura: a foto de campanha abre de uma janela até a tela enquanto o slogan se separa; depois vem o manifesto.
export default function Abertura() {
  return (
    <div className="relative">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[5vw] pt-6 text-[11px] uppercase tracking-[0.18em] sm:text-[12px]">
        <span className="text-marfim/70">Concept</span>
        <span className="pl-[0.4em] text-[15px] tracking-[0.4em]">NOHA</span>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="text-marfim/70 transition-colors duration-200 hover:text-marfim">
          Loja ↗
        </a>
      </header>

      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/img/campanha/venice.webp"
        title="Exclusividade a cada passo."
        date="Calçados masculinos · Recife, desde 2015"
        scrollToExpand="Role para entrar"
      >
        <div className="mx-auto w-full max-w-[1200px] pt-[10vh]">
          <h1 className="font-serif font-light leading-[1.02]" style={{ fontSize: "clamp(44px, 5.6vw, 100px)" }}>
            Nossos pés sabem aonde queremos <span className="italic text-ouro">chegar.</span>
          </h1>
          <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-marfim/70">
            E nos guiam, passo a passo, na direção dos nossos sonhos. A Noha nasceu para transformar a moda masculina com elegância e autenticidade.
          </p>
          <a
            href="#historia"
            onClick={(e) => {
              if (!lenisRef.current) return;
              e.preventDefault();
              lenisRef.current.scrollTo("#historia", { duration: 1.6 });
            }}
            className="mt-10 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-marfim/80 transition-colors duration-200 hover:text-marfim"
          >
            Nossa história <span aria-hidden className="text-ouro">↓</span>
          </a>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
